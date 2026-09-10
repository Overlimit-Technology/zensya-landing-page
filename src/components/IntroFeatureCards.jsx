import Reveal from './Reveal';

export default function IntroFeatureCards() {
  return (
    <Reveal as="div" className="intro-cards">
      <div className="intro-card">
        <img className="intro-card-icon" src="/assets/figma/icon-calendar-lg.svg" alt="" />
        <div className="intro-card-text">
          <div className="intro-card-title">Agenda Citas</div>
          <div className="intro-card-desc">
            Te facilitamos agendar una cita con el médico de tu preferencia.
          </div>
        </div>
      </div>
      <div className="intro-card">
        <img className="intro-card-icon" src="/assets/figma/icon-medical-service.svg" alt="" />
        <div className="intro-card-text">
          <div className="intro-card-title">Encuentra Especialistas</div>
          <div className="intro-card-desc">
            Te ofrecemos una lista cuidadosamente seleccionada de los mejores médicos para tu tratamiento.
          </div>
        </div>
      </div>
      <div className="intro-card">
        <img className="intro-card-icon" src="/assets/figma/icon-capsule.svg" alt="" />
        <div className="intro-card-text">
          <div className="intro-card-title">Farmacia Online</div>
          <div className="intro-card-desc">
            También podemos enviarte tus medicamentos recetados después de tu consulta en línea.
          </div>
        </div>
      </div>
    </Reveal>
  );
}
