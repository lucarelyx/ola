"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useStudentProfile } from "@/components/profile/profile-provider";
import { Icon } from "@/components/ui/icon";
import { publicAsset } from "@/lib/public-asset";

const questions = [
  {
    field: "nationality",
    label: "¿Cuál es tu nacionalidad?",
    help: "Indica una nacionalidad que tengas, no el país desde el que viajas. Si tienes nacionalidad española además de otra, podrás indicarlo después.",
    options: ["Argentina", "Alemania", "Austria", "Bélgica", "Bolivia", "Brasil", "Bulgaria", "Chile", "Chipre", "Colombia", "Croacia", "Dinamarca", "Ecuador", "Eslovaquia", "Eslovenia", "España", "Estados Unidos", "Estonia", "Finlandia", "Francia", "Grecia", "Hungría", "Irlanda", "Islandia", "Italia", "Letonia", "Liechtenstein", "Lituania", "Luxemburgo", "Malta", "México", "Noruega", "Países Bajos", "Perú", "Polonia", "Portugal", "Reino Unido", "República Checa", "Rumanía", "Suecia", "Suiza", "Venezuela", "Otra nacionalidad", "Prefiero no indicarla"],
  },
  {
    field: "spanishCitizenship",
    label: "¿Tienes también nacionalidad española?",
    help: "Si tienes doble nacionalidad y una es española, marca «Sí». El país desde el que viajes no cambia este dato.",
    options: ["Sí", "No", "No estoy seguro/a", "Prefiero no indicarlo"],
  },
  {
    field: "arrival",
    label: "¿Cuándo llegas a Barcelona?",
    help: "Tu momento de llegada nos ayuda a ordenar los primeros pasos.",
    options: ["Ya estoy en Barcelona", "En las próximas semanas", "En 1–3 meses", "Más adelante"],
  },
  {
    field: "situation",
    label: "¿Cuál es tu situación migratoria?",
    help: "Elige la opción que mejor te describe. La usaremos para mostrarte una guía de residencia orientativa.",
    options: ["Estancia por estudios", "Ciudadanía de la Unión Europea", "Ciudadanía de Islandia, Liechtenstein, Noruega o Suiza", "Estoy revisando mi situación", "Otra situación", "Prefiero no indicarla"],
  },
  {
    field: "housing",
    label: "¿Ya tienes alojamiento?",
    help: "Un lugar donde vivir también puede influir en otros trámites.",
    options: ["Sí, ya tengo alojamiento", "Estoy buscando alojamiento", "Tengo alojamiento temporal", "Prefiero no indicarlo"],
  },
  {
    field: "nie",
    label: "¿Tienes NIE?",
    help: "Recuerda: el NIE es un número, no una tarjeta física.",
    options: ["Sí, ya tengo el número", "Todavía no", "No lo sé", "Prefiero no indicarlo"],
  },
  {
    field: "tie",
    label: "¿Tienes TIE?",
    help: "La TIE es una tarjeta física para acreditar tu situación administrativa.",
    options: ["Sí, ya tengo la tarjeta", "Todavía no", "No aplica a mi situación", "No lo sé", "Prefiero no indicarlo"],
  },
  {
    field: "padron",
    label: "¿Tienes el padrón de Barcelona?",
    help: "El padrón registra tu domicilio en el municipio. Puedes revisar este dato más adelante.",
    options: ["Sí, ya tengo el padrón", "Todavía no", "No lo sé", "Prefiero no indicarlo"],
  },
] as const;

const emptyAnswers = { nationality: "", spanishCitizenship: "", arrival: "", situation: "", housing: "", nie: "", tie: "", padron: "" };

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [nationalityOther, setNationalityOther] = useState("");
  const { profile, ready, saveProfile } = useStudentProfile();
  const visibleQuestions = questions.filter((item) => {
    if (item.field === "spanishCitizenship" && answers.nationality === "España") return false;
    if (item.field === "situation" && (answers.nationality === "España" || answers.spanishCitizenship === "Sí")) return false;
    return true;
  });
  const question = visibleQuestions[step];
  const finished = step >= visibleQuestions.length;

  useEffect(() => {
    if (!ready) return;
    setAnswers({
      nationality: profile.nationality,
      spanishCitizenship: profile.spanishCitizenship,
      arrival: profile.arrival,
      situation: profile.situation,
      housing: profile.housing,
      nie: profile.nie,
      tie: profile.tie,
      padron: profile.padron,
    });
    setNationalityOther(profile.nationalityOther);
  }, [profile, ready]);

  function setAnswer(value: string) {
    setAnswers((current) => ({ ...current, [question.field]: value }));
  }

  const canContinue = !finished && ready && Boolean(answers[question.field]) && !(question.field === "nationality" && answers.nationality === "Otra nacionalidad" && !nationalityOther.trim());

  function continueOnboarding() {
    if (!canContinue) return;
    if (step === visibleQuestions.length - 1) saveProfile({ ...answers, nationalityOther: nationalityOther.trim() });
    setStep((current) => Math.min(current + 1, visibleQuestions.length));
  }

  const nationalityLabel = answers.nationality === "Otra nacionalidad" ? nationalityOther || answers.nationality : answers.nationality;
  const hasSpanishCitizenship = answers.nationality === "España" || answers.spanishCitizenship === "Sí";
  const statusLabel = (value: string, positive: string) => value.startsWith("Sí") ? positive : value === "Todavía no" ? "Pendiente" : value || "Sin indicar";
  const padronLabel = answers.housing === "Estoy buscando alojamiento" ? "Pendiente" : statusLabel(answers.padron, "Indicado como completado");

  return (
    <main className="onboarding-page">
      <header className="onboarding-header">
        <Link href="/" className="landing-brand"><Image src={publicAsset("/brand/ola-icono-app.svg")} width={38} height={38} alt="" /><span>Olá</span></Link>
        <Link href="/" className="onboarding-exit"><Icon name="close" size={19} /><span>Salir</span></Link>
      </header>
      <div className="onboarding-layout">
        <aside className="onboarding-aside">
          <div className="onboarding-aside-top"><span className="onboarding-star">✳</span><span>UN BUEN COMIENZO</span></div>
          <h1>Tu camino empieza <span>aquí.</span></h1>
          <p>Responde unas preguntas y prepararemos un punto de partida para tu nueva vida en Barcelona.</p>
          <div className="onboarding-aside-foot"><Icon name="shield" size={17} /><span>Al terminar, las respuestas se guardan en este navegador.</span></div>
          <div className="onboarding-decoration" aria-hidden="true"><span>Olá</span><i /></div>
        </aside>
        <section className="onboarding-form-card" aria-live="polite">
          {!finished ? (
            <>
              <div className="onboarding-progress-row">
                <span>PREGUNTA {String(step + 1).padStart(2, "0")} <i>/ {String(visibleQuestions.length).padStart(2, "0")}</i></span>
                <span>{Math.round(((step + 1) / visibleQuestions.length) * 100)}%</span>
              </div>
              <div className="onboarding-progress-track"><span style={{ width: (((step + 1) / visibleQuestions.length) * 100) + "%" }} /></div>
              <div className="question-heading"><h2>{question.label}</h2><p>{question.help}</p></div>
              {question.field === "nationality" ? (
                <div className="answer-grid">
                  <label className="sr-only" htmlFor="nationality">Selecciona tu nacionalidad</label>
                  <select id="nationality" className="answer-select" value={answers.nationality} onChange={(event) => setAnswer(event.target.value)} disabled={!ready}>
                    <option value="">Elige una opción</option>
                    {question.options.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  {answers.nationality === "Otra nacionalidad" && <input className="answer-other" value={nationalityOther} onChange={(event) => setNationalityOther(event.target.value)} placeholder="Escribe tu nacionalidad" aria-label="Escribe tu nacionalidad" />}
                </div>
              ) : (
                <div className="answer-grid">
                  {question.options.map((option, index) => {
                    const selected = answers[question.field] === option;
                    return (
                      <button
                        className={"answer-option" + (selected ? " selected" : "")}
                        type="button"
                        key={option}
                        onClick={() => setAnswer(option)}
                        disabled={!ready}
                        aria-pressed={selected}
                      >
                        <span className="answer-option-index">{String.fromCharCode(65 + index)}</span>
                        <span>{option}</span>
                        <span className="answer-radio">{selected && <i />}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="onboarding-form-footer">
                <button className="button button-back" type="button" onClick={() => setStep((current) => Math.max(current - 1, 0))} disabled={step === 0}>
                  <Icon name="arrow-left" size={17} /> Anterior
                </button>
                <button className="button button-blue" type="button" onClick={continueOnboarding} disabled={!canContinue}>
                  Continuar <Icon name="arrow-right" size={17} />
                </button>
              </div>
            </>
          ) : (
            <div className="onboarding-finished">
              <div className="finished-icon"><Icon name="check" size={26} /></div>
              <p className="section-kicker">TU PUNTO DE PARTIDA</p>
              <h2>Ya tenemos el mapa.<br /><span>El camino lo haces tú.</span></h2>
              <p className="finished-copy">El dashboard y el checklist ya reflejan estas respuestas. Se conservarán en este navegador.</p>
              <div className="finished-summary">
                <div><span>NACIONALIDAD</span><strong>{nationalityLabel || "Sin indicar"}</strong></div>
                <div><span>NACIONALIDAD ESPAÑOLA</span><strong>{hasSpanishCitizenship ? "Sí" : answers.spanishCitizenship || "Sin indicar"}</strong></div>
                <div><span>LLEGADA</span><strong>{answers.arrival || "Sin indicar"}</strong></div>
                <div><span>SITUACIÓN</span><strong>{hasSpanishCitizenship ? "Ciudadanía española" : answers.situation || "Sin indicar"}</strong></div>
                <div><span>ALOJAMIENTO</span><strong>{answers.housing || "Sin indicar"}</strong></div>
                <div><span>NIE</span><strong>{statusLabel(answers.nie, "Número indicado")}</strong></div>
                <div><span>TIE</span><strong>{statusLabel(answers.tie, "Tarjeta indicada")}</strong></div>
                <div><span>PADRÓN</span><strong>{padronLabel}</strong></div>
              </div>
              <div className="onboarding-form-footer">
                <button className="button button-back" type="button" onClick={() => setStep(visibleQuestions.length - 1)}>
                  <Icon name="arrow-left" size={17} /> Revisar respuestas
                </button>
                <Link className="button button-blue" href="/dashboard">
                  Ir a Inicio <Icon name="arrow-right" size={17} />
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
      <footer className="onboarding-footer"><span>Olá · TE ACOMPAÑA EN BARCELONA</span><span>Hecho para empezar con calma <b>✳</b></span></footer>
    </main>
  );
}
