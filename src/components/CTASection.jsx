import Reveal from './Reveal';
import RevealText from './RevealText';

export default function CTASection() {
  return (
    <div className="container-1-2-6 cta-card">
      <div className="container-2-3-0">
        <RevealText
          as="div"
          className="text-3-4-0"
          text="¿Listo Para Gestionar Tu Clínica 10 Veces Más Rápido?"
          step={30}
        />
        <RevealText
          as="div"
          className="text-3-4-1"
          text="Únete a las clínicas y consultorios que ya digitalizaron su día a día con Zensya. Sin contratos forzosos."
          startDelay={250}
          step={12}
        />
      </div>
      <Reveal as="div" className="container-2-3-1 cta-form" delay={500}>
        <div className="container-3-4-0 cta-email">
          <div className="container-4-5-0">
            <div className="container-5-6-0">
              <div className="text-6-7-0">
                Tu correo electrónico
              </div>
            </div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 16L18 12L14 8M18 12L6 12" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="container-3-4-1 cta-submit">
          <div className="container-4-5-0">
            <div className="text-5-6-1">
              Agendar Demo
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
