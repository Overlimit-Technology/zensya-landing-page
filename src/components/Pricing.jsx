import Reveal from './Reveal';
import RevealText from './RevealText';

export default function Pricing() {
  return (
    <div className="container-0-1-5">
      <div className="container-1-2-0">
        <div className="container-2-3-0 section-header-col">
          <Reveal as="div" className="container-3-4-0 section-badge">
            <div className="container-4-5-0">
              <div className="text-5-6-1">
                Nuestros Planes
              </div>
            </div>
          </Reveal>
          <RevealText
            as="div"
            className="text-3-4-1 section-heading"
            text="Elige el Plan Ideal Para Tu Consultorio"
            startDelay={100}
            step={35}
          />
          <RevealText
            as="div"
            className="text-3-4-2 section-subtext"
            text="Planes flexibles que se adaptan al tamaño de tu clínica o consultorio, sin contratos forzosos."
            startDelay={300}
            step={15}
          />
        </div>
      </div>
      <Reveal as="div" className="container-1-2-1 pricing-grid">
        <div className="container-2-3-0">
          <div className="container-3-4-0">
            <div className="container-4-5-0">
              <div className="container-5-6-0">
                <div className="text-6-7-0">
                  Plan Freemium
                </div>
                <div className="text-6-7-1">
                  Ideal para consultorios pequeños que recién comienzan a
                digitalizar su gestión.
                </div>
              </div>
              <div className="container-5-6-1">
                <div className="text-6-7-0">
                  GRATIS
                </div>
              </div>
            </div>
            <div className="container-4-5-1">
              <div className="container-5-6-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  1 usuario colaborador
                </div>
              </div>
              <div className="container-5-6-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  1 reunión por semana
                </div>
              </div>
              <div className="container-5-6-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Soporte al cliente 24/7
                </div>
              </div>
              <div className="container-5-6-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Sin actualizaciones disponibles
                </div>
              </div>
              <div className="container-5-6-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Sin administrador incluido
                </div>
              </div>
              <div className="container-5-6-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  1 usuario colaborador
                </div>
              </div>
            </div>
            <div className="container-4-5-2">
              <div className="container-5-6-0">
                <div className="text-6-7-1">
                  Comenzar
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container-2-3-1">
          <div className="container-3-4-0">
            <div className="container-4-5-0">
              <div className="container-5-6-0">
                <div className="text-6-7-0">
                  Plan Premium
                </div>
                <div className="text-6-7-1">
                  Para clínicas en crecimiento que necesitan más capacidad y
                soporte prioritario.
                </div>
              </div>
              <div className="container-5-6-1">
                <div className="text-6-7-0">
                  $25/Mes
                </div>
              </div>
            </div>
            <div className="container-4-5-1">
              <div className="container-5-6-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  5 usuarios colaboradores
                </div>
              </div>
              <div className="container-5-6-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  5 reuniones por semana
                </div>
              </div>
              <div className="container-5-6-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Soporte al cliente 24/7
                </div>
              </div>
              <div className="container-5-6-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  3 actualizaciones disponibles
                </div>
              </div>
              <div className="container-5-6-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Administrador incluido
                </div>
              </div>
              <div className="container-5-6-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  1 usuario colaborador
                </div>
              </div>
            </div>
            <div className="container-4-5-2">
              <div className="container-5-6-0">
                <div className="text-6-7-1">
                  Comenzar
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container-2-3-2">
          <div className="container-3-4-0">
            <div className="container-4-5-0">
              <div className="container-5-6-0">
                <div className="text-6-7-0">
                  Plan Organización
                </div>
                <div className="text-6-7-1">
                  Para redes de clínicas y hospitales que necesitan control
                total sobre múltiples sedes.
                </div>
              </div>
              <div className="container-5-6-1">
                <div className="text-6-7-0">
                  $50/Mes
                </div>
              </div>
            </div>
            <div className="container-4-5-1">
              <div className="container-5-6-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Usuarios colaboradores ilimitados
                </div>
              </div>
              <div className="container-5-6-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Reuniones ilimitadas por semana
                </div>
              </div>
              <div className="container-5-6-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Soporte al cliente 24/7
                </div>
              </div>
              <div className="container-5-6-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Actualizaciones ilimitadas
                </div>
              </div>
              <div className="container-5-6-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  Administrador y superadministrador incluidos
                </div>
              </div>
              <div className="container-5-6-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-6-7-1">
                  1 usuario colaborador
                </div>
              </div>
            </div>
            <div className="container-4-5-2">
              <div className="container-5-6-0">
                <div className="text-6-7-1">
                  Comenzar
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
