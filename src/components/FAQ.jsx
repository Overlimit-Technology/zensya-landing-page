import Reveal from './Reveal';
import RevealText from './RevealText';

export default function FAQ() {
  return (
    <div className="container-0-1-6">
      <div className="container-1-2-0 section-header-row">
        <div className="container-2-3-0 section-header-col">
          <Reveal as="div" className="container-3-4-0 section-badge">
            <div className="container-4-5-0">
              <div className="text-5-6-1">
                Preguntas Frecuentes
              </div>
            </div>
          </Reveal>
          <RevealText
            as="div"
            className="text-3-4-1 section-heading"
            text="Resolvemos Tus Dudas Sobre Zensya"
            startDelay={100}
            step={35}
          />
          <RevealText
            as="div"
            className="text-3-4-2 section-subtext"
            text="Si tienes otra pregunta, nuestro equipo de soporte está disponible para ayudarte."
            startDelay={300}
            step={15}
          />
        </div>
        <img className="section-header-mark" src="/assets/zensya/zensya-isologo.png" alt="" width={160} height={160} />
      </div>
      <Reveal as="div" className="container-1-2-1 faq-grid">
        <div className="container-2-3-0">
          <div className="container-3-4-0">
            <div className="container-4-5-0">
              <div className="text-5-6-0">
                ¿Puedo gestionar la agenda y los recordatorios de citas?
              </div>
              <div className="text-5-6-1">
                Sí, Zensya te permite agendar, reprogramar y enviar recordatorios
              automáticos a tus pacientes por WhatsApp, SMS o correo.
              </div>
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="56" height="56" rx="28" fill="var(--accent)" />
                <path d="M26.5858 23.7573L32.2426 23.7573L32.2426 29.4141M32.2426 23.7573L23.7573 32.2425" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div className="container-3-4-1">
            <div className="container-4-5-0">
              <div className="text-5-6-0">
                ¿En qué se diferencia Zensya de otras plataformas de gestión clínica?
              </div>
              <div className="text-5-6-1">
                Centralizamos ficha clínica, agenda, facturación y telemedicina en
              un solo lugar, sin necesidad de sistemas separados.
              </div>
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <foreignObject x="-40" y="-40" width="136" height="136">
                  <div xmlns="http://www.w3.org/1999/xhtml" style={{ backdropFilter: "blur(20px)", clipPath: "url(#bgblur_0_614_22585_clip_path)", height: "100%", width: "100%" }} />
                </foreignObject>
                <g data-figma-bg-blur-radius="40">
                  <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" fill="url(#paint0_linear_614_22585)" fillOpacity="0.8" />
                  <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" stroke="url(#paint1_linear_614_22585)" />
                  <path d="M26.5858 23.7573L32.2426 23.7573L32.2426 29.4141M32.2426 23.7573L23.7573 32.2425" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <defs>
                  <clipPath id="bgblur_0_614_22585_clip_path" transform="translate(40 40)">
                    <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" />
                  </clipPath>
                  <linearGradient id="paint0_linear_614_22585" x1="-5.56056" y1="-5.90927" x2="74.0883" y2="12.7405" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#363636" stopOpacity="0" />
                    <stop offset="1" stopColor="#363636" stopOpacity="0.45" />
                  </linearGradient>
                  <linearGradient id="paint1_linear_614_22585" x1="-1.06479" y1="0.00000267429" x2="65.4464" y2="14.7903" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#363636" stopOpacity="0.43" />
                    <stop offset="0.966942" stopColor="#363636" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <div className="container-3-4-2">
            <div className="container-4-5-0">
              <div className="text-5-6-0">
                ¿Qué tipo de soporte y mantenimiento incluye?
              </div>
              <div className="text-5-6-1">
                Todos los planes incluyen soporte técnico y actualizaciones; los
              planes superiores suman un administrador de cuenta dedicado.
              </div>
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <foreignObject x="-40" y="-40" width="136" height="136">
                  <div xmlns="http://www.w3.org/1999/xhtml" style={{ backdropFilter: "blur(20px)", clipPath: "url(#bgblur_0_614_22592_clip_path)", height: "100%", width: "100%" }} />
                </foreignObject>
                <g data-figma-bg-blur-radius="40">
                  <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" fill="url(#paint0_linear_614_22592)" fillOpacity="0.8" />
                  <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" stroke="url(#paint1_linear_614_22592)" />
                  <path d="M26.5858 23.7573L32.2426 23.7573L32.2426 29.4141M32.2426 23.7573L23.7573 32.2425" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <defs>
                  <clipPath id="bgblur_0_614_22592_clip_path" transform="translate(40 40)">
                    <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" />
                  </clipPath>
                  <linearGradient id="paint0_linear_614_22592" x1="-5.56056" y1="-5.90927" x2="74.0883" y2="12.7405" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#363636" stopOpacity="0" />
                    <stop offset="1" stopColor="#363636" stopOpacity="0.45" />
                  </linearGradient>
                  <linearGradient id="paint1_linear_614_22592" x1="-1.06479" y1="0.00000267429" x2="65.4464" y2="14.7903" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#363636" stopOpacity="0.43" />
                    <stop offset="0.966942" stopColor="#363636" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <div className="container-3-4-3">
            <div className="container-4-5-0">
              <div className="text-5-6-0">
                ¿Mis datos y los de mis pacientes están seguros en Zensya?
              </div>
              <div className="text-5-6-1">
                Sí, toda la información se almacena cifrada y cumple con los
              estándares de protección de datos de salud.
              </div>
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <foreignObject x="-40" y="-40" width="136" height="136">
                  <div xmlns="http://www.w3.org/1999/xhtml" style={{ backdropFilter: "blur(20px)", clipPath: "url(#bgblur_0_614_22599_clip_path)", height: "100%", width: "100%" }} />
                </foreignObject>
                <g data-figma-bg-blur-radius="40">
                  <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" fill="url(#paint0_linear_614_22599)" fillOpacity="0.8" />
                  <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" stroke="url(#paint1_linear_614_22599)" />
                  <path d="M26.5858 23.7573L32.2426 23.7573L32.2426 29.4141M32.2426 23.7573L23.7573 32.2425" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <defs>
                  <clipPath id="bgblur_0_614_22599_clip_path" transform="translate(40 40)">
                    <path d="M28 0.5C43.1878 0.5 55.5 12.8122 55.5 28C55.5 43.1878 43.1878 55.5 28 55.5C12.8122 55.5 0.5 43.1878 0.5 28C0.5 12.8122 12.8122 0.5 28 0.5Z" />
                  </clipPath>
                  <linearGradient id="paint0_linear_614_22599" x1="-5.56056" y1="-5.90927" x2="74.0883" y2="12.7405" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#363636" stopOpacity="0" />
                    <stop offset="1" stopColor="#363636" stopOpacity="0.45" />
                  </linearGradient>
                  <linearGradient id="paint1_linear_614_22599" x1="-1.06479" y1="0.00000267429" x2="65.4464" y2="14.7903" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#363636" stopOpacity="0.43" />
                    <stop offset="0.966942" stopColor="#363636" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
