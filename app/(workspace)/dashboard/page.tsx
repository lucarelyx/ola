"use client";

import Link from "next/link";
import { useChecklist } from "@/components/checklist/checklist-provider";
import { useStudentProfile } from "@/components/profile/profile-provider";
import { GuideCard } from "@/components/tramites/guide-card";
import { Icon } from "@/components/ui/icon";
import { guides } from "@/data/guides";
import { getCitizenshipRoute, getRoutePersonalizationNote, getTasksForProfile } from "@/data/tasks";

export default function DashboardPage() {
  const { completed } = useChecklist();
  const { profile } = useStudentProfile();
  const routeTasks = getTasksForProfile(profile);
  const completedCount = routeTasks.filter((task) => completed.has(task.id)).length;
  const progress = Math.round((completedCount / routeTasks.length) * 100);
  const nextTasks = routeTasks.filter((task) => !completed.has(task.id)).slice(0, 3);
  const nextTask = nextTasks[0];
  const citizenshipRoute = getCitizenshipRoute(profile);
  const euRoute = citizenshipRoute === "eu";
  const tieRoute = routeTasks.some((task) => task.id === "tie-review");
  const spanishRoute = citizenshipRoute === "spanish";
  const recommendedSlugs = euRoute
    ? ["certificado-ue", "empadronamiento", "tarjeta-sanitaria", "cuenta-bancaria", "linea-movil"]
    : spanishRoute
      ? ["empadronamiento", "tarjeta-sanitaria", "movilidad", "cuenta-bancaria", "linea-movil"]
      : tieRoute
        ? ["tie", "empadronamiento", "tarjeta-sanitaria", "cuenta-bancaria", "linea-movil"]
        : ["nie", "empadronamiento", "tarjeta-sanitaria", "cuenta-bancaria", "linea-movil"];
  const recommendedGuides = guides.filter((guide) => recommendedSlugs.includes(guide.slug));
  const nationality = profile.nationality === "Otra nacionalidad" ? profile.nationalityOther || "Otra nacionalidad" : profile.nationality || "Sin indicar";
  const nationalitySummary = profile.spanishCitizenship === "Sí" && nationality !== "España" && nationality !== "Sin indicar"
    ? nationality + " + España"
    : nationality;
  const padronPending = profile.housing === "Estoy buscando alojamiento";
  const arrivalMessage = profile.arrival === "Ya estoy en Barcelona"
    ? "Barcelona ya es tu casa. Vamos con lo que sigue."
    : profile.arrival
      ? "Prepara tu llegada a Barcelona, paso a paso."
      : "Completa tu punto de partida para organizar tu ruta.";

  return (
    <div className="page-stack">
      <section className="dashboard-welcome">
        <div>
          <div className="section-kicker">TU PROCESO, PASO A PASO</div>
          <h2>¡Hola! <span className="hello-spark">✳</span></h2>
          <p>{arrivalMessage}</p>
        </div>
        <div className="welcome-location"><Icon name="map-pin" size={17} /><span>Barcelona, España</span></div>
      </section>

      <section className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <div className="dashboard-hero-label"><span /> TU RUTA DE LLEGADA</div>
          <h3>Tu ruta<br />empieza aquí.</h3>
          <p>{nextTask ? "Tu siguiente paso: " + nextTask.title + "." : "Has completado todos los pasos de tu ruta."}</p>
          <Link href={nextTask ? "/tramites/" + nextTask.guideSlug : "/checklist"} className="button button-white button-hero">{nextTask ? "Ver la guía" : "Revisar checklist"} <Icon name="arrow-right" size={17} /></Link>
        </div>
        <div className="dashboard-progress-block">
          <div className="progress-ring" style={{ "--progress": progress + "%" } as React.CSSProperties}>
            <div><strong>{progress}<small>%</small></strong><span>PROGRESO</span></div>
          </div>
          <span className="progress-caption">{completedCount} de {routeTasks.length} pasos completados</span>
          <Link href="/checklist" className="progress-link">Ver checklist <Icon name="arrow-up-right" size={15} /></Link>
        </div>
        <div className="hero-contour contour-one" /><div className="hero-contour contour-two" />
      </section>

      <div className="dashboard-columns">
        <section className="panel next-steps-panel">
          <div className="panel-heading">
            <div><p className="section-kicker">A CONTINUACIÓN</p><h3>Tus próximos pasos</h3></div>
            <Link href="/checklist" className="small-link">Ver todos <Icon name="arrow-right" size={15} /></Link>
          </div>
          <div className="route-personalization-note"><Icon name="sparkles" size={16} /><span>{getRoutePersonalizationNote(profile)}</span></div>
          <div className="next-step-list">
            {nextTasks.map((task, index) => {
              const guide = guides.find((item) => item.slug === task.guideSlug);
              return (
                <Link href={"/tramites/" + task.guideSlug} className="next-step-row" key={task.id}>
                  <span className={"step-order" + (index === 0 ? " step-order-current" : "")}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={"next-step-icon tone-" + (guide?.tone ?? "blue")}><Icon name={guide?.icon ?? "file"} size={18} /></span>
                  <span className="next-step-copy"><strong>{task.title}</strong><span>{task.description}</span></span>
                  <Icon name="chevron-right" size={18} />
                </Link>
              );
            })}
            {nextTasks.length === 0 && <div className="all-done"><span><Icon name="check" size={18} /></span><strong>¡Todo listo!</strong><p>Has completado los pasos de esta ruta.</p></div>}
          </div>
        </section>

        <section className="panel profile-panel">
          <div className="panel-heading">
            <div><p className="section-kicker">TU PUNTO DE PARTIDA</p><h3>Así va tu llegada</h3></div>
            <div className="profile-mini-avatar"><Icon name="user" size={17} /></div>
          </div>
          <div className="profile-facts">
            <div><span>{profile.spanishCitizenship === "Sí" ? "NACIONALIDADES" : "PAÍS DE NACIONALIDAD"}</span><strong><Icon name="globe" size={15} /> {nationalitySummary}</strong></div>
            <div><span>SITUACIÓN</span><strong><Icon name="book" size={15} /> {profile.spanishCitizenship === "Sí" || profile.nationality === "España" ? "Ciudadanía española" : profile.situation || "Sin indicar"}</strong></div>
            <div><span>ALOJAMIENTO</span><strong><i className={"fact-status " + (profile.housing.startsWith("Sí") ? "fact-status-ready" : "fact-status-pending")} /> {profile.housing || "Sin indicar"}</strong></div>
            <div><span>NIE</span><strong><i className={"fact-status " + (profile.nie.startsWith("Sí") ? "fact-status-ready" : "fact-status-pending")} /> {profile.nie || "Sin indicar"}</strong></div>
            <div><span>TIE</span><strong><i className={"fact-status " + (profile.tie.startsWith("Sí") ? "fact-status-ready" : "fact-status-pending")} /> {profile.tie || "Sin indicar"}</strong></div>
            <div><span>PADRÓN</span><strong><i className={"fact-status " + (!padronPending && profile.padron.startsWith("Sí") ? "fact-status-ready" : "fact-status-pending")} /> {padronPending ? "Pendiente" : profile.padron || "Sin indicar"}</strong></div>
          </div>
          <Link className="profile-panel-link" href="/onboarding">Editar mis respuestas <Icon name="arrow-up-right" size={16} /></Link>
        </section>
      </div>

      <section className="dashboard-guides">
        <div className="panel-heading">
          <div><p className="section-kicker">PARA SEGUIR AVANZANDO</p><h3>Guías que te pueden ayudar</h3></div>
          <Link href="/tramites" className="small-link">Todas las guías <Icon name="arrow-right" size={15} /></Link>
        </div>
        <div className="dashboard-guide-grid">
          {recommendedGuides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
        </div>
      </section>
      <div className="dashboard-note"><Icon name="shield" size={16} /><span>Las guías enlazan a fuentes oficiales. Confirma los requisitos aplicables a tu situación antes de iniciar un trámite.</span></div>
    </div>
  );
}
