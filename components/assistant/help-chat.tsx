"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useChecklist } from "@/components/checklist/checklist-provider";
import { useStudentProfile, type StudentProfile } from "@/components/profile/profile-provider";
import { Icon } from "@/components/ui/icon";
import { getGuide, guides } from "@/data/guides";
import { getTasksForProfile } from "@/data/tasks";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  points?: string[];
  guideSlugs?: string[];
  suggestions?: string[];
  showAllGuides?: boolean;
};

const quickQuestions = [
  "¿Qué necesito para el padrón?",
  "¿Qué diferencia hay entre NIE y TIE?",
  "¿Cuál es mi siguiente paso?",
];

const topicAliases = [
  { slug: "empadronamiento", terms: ["padron", "empadronamiento", "empadronar", "oac", "domicilio"] },
  { slug: "nie", terms: ["nie", "ex15", "ex 15", "numero nie"] },
  { slug: "tie", terms: ["tie", "huellas", "ex17", "ex 17", "tarjeta de extranjero"] },
  { slug: "certificado-ue", terms: ["ue", "eee", "eea", "suiza", "europea", "ex18", "ex 18", "certificado verde"] },
  { slug: "tarjeta-sanitaria", terms: ["tsi", "tarjeta sanitaria", "catsalut", "medico", "salud"] },
  { slug: "movilidad", terms: ["transporte", "metro", "bus", "t-usual", "tmb", "movilidad"] },
  { slug: "vivienda", terms: ["alojamiento", "vivienda", "alquiler", "habitacion", "contrato de alquiler"] },
  { slug: "cuenta-bancaria", terms: ["banco", "cuenta", "iban", "comisiones"] },
  { slug: "linea-movil", terms: ["movil", "telefono", "sim", "tarjeta sim", "datos moviles"] },
];

const stopWords = new Set([
  "como", "cuando", "donde", "cual", "cuales", "que", "quien", "quiero", "necesito", "puedo",
  "tengo", "tiene", "para", "sobre", "esta", "este", "esto", "estas", "estos", "una", "uno",
  "unos", "unas", "con", "sin", "por", "del", "las", "los", "les", "sus", "mi", "mis",
  "hola", "ayuda", "informacion", "paso", "pasos", "hacer", "hacerlo", "dime", "explica",
]);

function normalize(value: string) {
  return value.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getAliasMatches(query: string) {
  const normalized = normalize(query);
  const words = new Set(normalized.split(/[^a-z0-9]+/).filter(Boolean));
  return topicAliases
    .filter(({ terms }) => terms.some((term) => {
      const cleanTerm = normalize(term);
      return cleanTerm.includes(" ") ? normalized.includes(cleanTerm) : words.has(cleanTerm);
    }))
    .map(({ slug }) => slug);
}

function rankGuideSlugs(query: string) {
  const words = normalize(query).split(/[^a-z0-9]+/).filter((word) => word.length > 2 && !stopWords.has(word));
  const ranked = guides.map((guide) => {
    const titleWords = new Set(normalize(guide.title).split(/[^a-z0-9]+/).filter(Boolean));
    const contentWords = new Set(normalize([
      guide.category,
      guide.summary,
      guide.purpose,
      ...guide.keywords,
      ...guide.requirements,
      ...guide.documents,
      ...guide.steps,
    ].join(" ")).split(/[^a-z0-9]+/).filter(Boolean));
    const score = words.reduce((total, word) => total + (titleWords.has(word) ? 3 : contentWords.has(word) ? 1 : 0), 0);
    return { slug: guide.slug, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score);

  if (!ranked.length) return [];
  const topScore = ranked[0].score;
  return ranked.filter((item) => item.score === topScore).slice(0, 3).map((item) => item.slug);
}

function guideAnswer(slug: string, query: string): ChatMessage {
  const guide = getGuide(slug);
  if (!guide) return { role: "assistant", text: "No encuentro esa guía ahora mismo. Puedes revisar todas desde la sección de trámites.", guideSlugs: [] };

  const normalized = normalize(query);
  const asksForDocuments = /\b(document|documentos|papeles|llevar|preparar|necesito)\b/.test(normalized);
  const asksForSteps = /\b(pasos|como|tramitar|solicitar|hacer|presentar|cita|donde)\b/.test(normalized);
  const asksForCost = /\b(coste|costo|precio|cuanto|tasa|pagar|gratis)\b/.test(normalized);
  const asksForTiming = /\b(plazo|tiempo|cuando|tardar|tarda)\b/.test(normalized);

  if (asksForCost) {
    return { role: "assistant", text: guide.title + ": " + guide.cost, guideSlugs: [guide.slug] };
  }
  if (asksForTiming) {
    return { role: "assistant", text: guide.title + ": " + guide.timing, guideSlugs: [guide.slug] };
  }
  if (asksForSteps) {
    return {
      role: "assistant",
      text: "Puedes avanzar con estos pasos para " + guide.title + ":",
      points: guide.steps,
      guideSlugs: [guide.slug],
    };
  }
  if (asksForDocuments) {
    return {
      role: "assistant",
      text: "Para " + guide.title + ", la guía recomienda preparar:",
      points: guide.documents,
      guideSlugs: [guide.slug],
    };
  }
  return {
    role: "assistant",
    text: guide.summary + " Para empezar: " + guide.steps[0],
    points: [guide.requirements[0]],
    guideSlugs: [guide.slug],
  };
}

function answerQuestion(query: string, profile: StudentProfile, completed: Set<string>): ChatMessage {
  const normalized = normalize(query);
  const words = normalized.split(/[^a-z0-9]+/).filter(Boolean);
  if (/\b(todas|todas las|lista|listado)\b/.test(normalized) && /\b(guias|tramites)\b/.test(normalized)) {
    return { role: "assistant", text: "Aquí tienes todas las guías disponibles para consultar.", showAllGuides: true };
  }
  const asksNextStep = /\b(siguiente|sigue|ahora|ruta|prioridad|empiezo)\b/.test(normalized)
    || normalized.includes("que hago")
    || normalized.includes("por donde");

  if (asksNextStep) {
    const nextTask = getTasksForProfile(profile).find((task) => !completed.has(task.id));
    if (!nextTask) {
      return { role: "assistant", text: "Has marcado como completados todos los pasos de tu ruta actual. Puedes revisar una guía o actualizar tus respuestas del perfil." };
    }
    return {
      role: "assistant",
      text: "Según tu perfil, tu siguiente paso es: " + nextTask.title + ". " + nextTask.description,
      guideSlugs: [nextTask.guideSlug],
    };
  }

  const asksDifference = normalized.includes("diferencia") && (words.includes("nie") || words.includes("tie"));
  if (asksDifference || (words.includes("nie") && words.includes("tie"))) {
    return {
      role: "assistant",
      text: "El NIE es un número de identificación. La TIE es la tarjeta física que acredita una autorización de estancia o residencia. Revisa cada guía para confirmar cuál se aplica a tu caso.",
      guideSlugs: ["nie", "tie"],
    };
  }

  const aliasMatches = getAliasMatches(query);
  const asksAppointment = /\b(cita|cita previa|reservar hora)\b/.test(normalized);
  if (asksAppointment && aliasMatches.length === 0) {
    return {
      role: "assistant",
      text: "La cita depende del trámite. ¿Cuál necesitas hacer?",
      guideSlugs: ["tie", "empadronamiento", "nie", "certificado-ue"],
    };
  }

  if (aliasMatches.length === 1) return guideAnswer(aliasMatches[0], query);
  if (aliasMatches.length > 1) {
    return {
      role: "assistant",
      text: "Encontré varios temas relacionados. Elige la guía que corresponde a tu trámite:",
      guideSlugs: aliasMatches.slice(0, 3),
    };
  }

  const rankedMatches = rankGuideSlugs(query);
  if (rankedMatches.length === 1) return guideAnswer(rankedMatches[0], query);
  if (rankedMatches.length > 1) {
    return {
      role: "assistant",
      text: "No estoy seguro de cuál trámite quieres consultar. ¿Te refieres a una de estas guías?",
      guideSlugs: rankedMatches,
    };
  }

  if (words.length <= 2 && words.some((word) => ["hola", "buenas", "hey", "ola"].includes(word))) {
    return {
      role: "assistant",
      text: "¡Hola! Puedo orientarte con las guías de Olá o ayudarte a encontrar tu siguiente paso. ¿Qué trámite tienes en mente?",
      suggestions: quickQuestions,
    };
  }

  return {
    role: "assistant",
    text: "Todavía no encuentro esa respuesta en las guías de Olá. Puedo ayudarte con estos temas o mostrarte todas las guías.",
    guideSlugs: ["nie", "tie", "empadronamiento", "certificado-ue"],
    suggestions: ["Muéstrame todas las guías", "¿Cuál es mi siguiente paso?"],
  };
}

export function HelpChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLInputElement>(null);
  const { profile } = useStudentProfile();
  const { completed } = useChecklist();

  useEffect(() => {
    if (isOpen) questionRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && messages.length > 0) {
      transcriptRef.current?.scrollTo({ top: transcriptRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [isOpen, messages]);

  function sendMessage(message: string) {
    const text = message.trim();
    if (!text) return;
    const answer = answerQuestion(text, profile, completed);
    setMessages((current) => [...current, { role: "user", text }, answer]);
    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <>
      {isOpen && (
        <section id="assistant-panel" className="assistant-panel" role="dialog" aria-labelledby="assistant-title" aria-modal="false">
          <header className="assistant-header">
            <span className="assistant-avatar"><Icon name="sparkles" size={19} /></span>
            <div className="assistant-heading"><strong id="assistant-title">Asistente de Olá</strong><span>Orientación desde tus guías</span></div>
            <button type="button" className="assistant-close" onClick={() => setIsOpen(false)} aria-label="Cerrar asistente"><Icon name="close" size={19} /></button>
          </header>

          <div className="assistant-transcript" ref={transcriptRef} role="log" aria-live="polite" aria-label="Conversación con el asistente">
            <div className="assistant-message assistant-message-bot">
              <p>¡Hola! Puedo ayudarte a encontrar información sobre los trámites de Barcelona.</p>
              <p>Mis respuestas se basan en las guías del prototipo. No compartas aquí documentos ni números personales.</p>
            </div>
            {messages.map((message, index) => (
              <div className={"assistant-message " + (message.role === "user" ? "assistant-message-user" : "assistant-message-bot")} key={message.role + "-" + index}>
                <p>{message.text}</p>
                {message.points && <ul>{message.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                {message.guideSlugs && message.guideSlugs.length > 0 && (
                  <div className="assistant-guide-links">
                    {message.guideSlugs.map((slug) => {
                      const guide = getGuide(slug);
                      if (!guide) return null;
                      return (
                        <article className="assistant-guide-card" key={slug}>
                          <div><strong>{guide.title}</strong><span>{guide.summary}</span></div>
                          <Link href={"/tramites/" + guide.slug} onClick={() => setIsOpen(false)}>Abrir guía <Icon name="arrow-up-right" size={14} /></Link>
                          {guide.sources[0] && <a className="assistant-source-link" href={guide.sources[0].href} target="_blank" rel="noreferrer">Fuente oficial <Icon name="external" size={13} /></a>}
                        </article>
                      );
                    })}
                  </div>
                )}
                {message.showAllGuides && <Link className="assistant-all-guides" href="/tramites" onClick={() => setIsOpen(false)}>Ver todas las guías <Icon name="arrow-up-right" size={14} /></Link>}
                {message.suggestions && (
                  <div className="assistant-suggestions">
                    {message.suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => sendMessage(suggestion)}>{suggestion}</button>)}
                  </div>
                )}
              </div>
            ))}
          </div>

          {messages.length === 0 && (
            <div className="assistant-suggestions assistant-initial-suggestions" aria-label="Preguntas frecuentes">
              {quickQuestions.map((question) => <button type="button" key={question} onClick={() => sendMessage(question)}>{question}</button>)}
            </div>
          )}

          <form className="assistant-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="assistant-question">Escribe tu pregunta</label>
            <input ref={questionRef} id="assistant-question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Escribe una pregunta…" maxLength={500} />
            <button type="submit" disabled={!input.trim()} aria-label="Enviar pregunta"><Icon name="arrow-right" size={18} /></button>
          </form>
          <p className="assistant-disclaimer">Confirma los requisitos con la fuente oficial de cada guía.</p>
        </section>
      )}

      <button
        type="button"
        className="assistant-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "assistant-panel" : undefined}
        aria-label={isOpen ? "Cerrar asistente de Olá" : "Abrir asistente de Olá"}
      >
        <Icon name={isOpen ? "close" : "sparkles"} size={19} />
        <span>{isOpen ? "Cerrar" : "¿Te ayudo?"}</span>
      </button>
    </>
  );
}
