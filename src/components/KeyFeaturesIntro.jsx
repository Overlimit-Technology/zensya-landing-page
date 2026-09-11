import Reveal from './Reveal';
import RevealText from './RevealText';

export default function KeyFeaturesIntro() {
  return (
    <div className="container-1-2-0">
      <div className="container-2-3-0 section-header-row">
        <div className="container-3-4-0 section-header-col">
          <Reveal as="div" className="container-4-5-0 section-badge">
            <div className="container-5-6-0">
              <div className="text-6-7-1">
                Funcionalidades
              </div>
            </div>
          </Reveal>
          <RevealText
            as="div"
            className="text-4-5-1 section-heading"
            text="Ahorra Tiempo Con Todo en Una Sola Plataforma"
            startDelay={100}
            step={35}
          />
          <RevealText
            as="div"
            className="text-4-5-2 section-subtext"
            text="Ficha clínica, agenda, facturación y telemedicina conectados entre sí, sin hojas de cálculo ni sistemas separados."
            startDelay={300}
            step={15}
          />
        </div>
        <img className="section-header-mark" src="/assets/zensya/zensya-isologo.png" alt="" width={160} height={160} />
      </div>
    </div>
  );
}
