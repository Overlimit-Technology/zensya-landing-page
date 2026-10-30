// PHome · sección 1: Hero Section (generado desde el HTML de Framer)
// La captura del hero se elige según el tema desde el primer render (sin parpadeo claro→oscuro).
const heroSrc = () => (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? '/framer-assets/hero-dark.webp' : '/framer-assets/hero-light.webp');

export default function HeroSection() {
  return (
    <header className={"framer-s3y4xe"} data-framer-name={"Hero Section"}>
      <div className={"framer-x5796s"} data-framer-name={"Details"}>
        <div className={"framer-19z3v7q"}>
          <div className={"framer-1owjcqo"}>
            <div className={"framer-kxuvye"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}} data-fx-inview={"{\"text\":true,\"trigger\":\"appear\",\"initial\":{\"opacity\":0,\"y\":10,\"blur\":5},\"transition\":{\"type\":\"spring\",\"stiffness\":80,\"damping\":30,\"mass\":1,\"delay\":0.2},\"stagger\":0.1}"}>
              <h5 className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(80, 201, 213))"}}>
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"operativo,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"fuera"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"de"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tu"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"cabeza"}
                </span>
              </h5>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1rlf5dc"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}} data-fx-inview={"{\"text\":true,\"trigger\":\"appear\",\"initial\":{\"opacity\":0,\"y\":10,\"blur\":5},\"transition\":{\"type\":\"spring\",\"stiffness\":80,\"damping\":30,\"mass\":1,\"delay\":0.2},\"stagger\":0.1}"}>
              <h1 className={"framer-text framer-styles-preset-1qr538x"} data-styles-preset={"rZ21GWoY5"} style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-6bcfaa8b-d7ce-4426-96f0-29ac0e6b37b9, rgb(var(--fx-ink-rgb)))"}} data-ab={"home-titulo"}>
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Zensya"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"piensa"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"operativo."}
                </span>
                {" "}
                <br className={"framer-text"} />
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Tú,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tus"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"pacientes."}
                </span>
              </h1>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1rlf5dc"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}} data-fx-inview={"{\"text\":true,\"trigger\":\"appear\",\"initial\":{\"opacity\":0,\"y\":10,\"blur\":5},\"transition\":{\"type\":\"spring\",\"stiffness\":80,\"damping\":30,\"mass\":1,\"delay\":0.2},\"stagger\":0.1}"}>
              <h2 style={{"--font-selector":"RlM7U3luZS1ib2xk","--framer-font-family":"\"Syne\", \"Syne Placeholder\", sans-serif","--framer-font-open-type-features":"'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on","--framer-font-size":"54px","--framer-font-weight":"700","--framer-letter-spacing":"-2px","--framer-line-height":"120%","--framer-text-alignment":"center","--framer-text-color":"var(--token-6bcfaa8b-d7ce-4426-96f0-29ac0e6b37b9, rgb(var(--fx-ink-rgb)))"}} className={"framer-text"} data-ab={"home-titulo"}>
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Zensya"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"piensa"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"operativo."}
                </span>
                {" "}
                <br className={"framer-text"} />
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Tú,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tus"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"pacientes."}
                </span>
              </h2>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1rlf5dc"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}} data-fx-inview={"{\"text\":true,\"trigger\":\"appear\",\"initial\":{\"opacity\":0,\"y\":10,\"blur\":5},\"transition\":{\"type\":\"spring\",\"stiffness\":80,\"damping\":30,\"mass\":1,\"delay\":0.2},\"stagger\":0.1}"}>
              <h2 className={"framer-text framer-styles-preset-8oj8ud"} data-styles-preset={"RpoCE1n0w"} style={{"--framer-text-alignment":"center","--framer-text-color":"var(--token-6bcfaa8b-d7ce-4426-96f0-29ac0e6b37b9, rgb(var(--fx-ink-rgb)))"}} data-ab={"home-titulo"}>
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Zensya"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"piensa"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"operativo."}
                </span>
                {" "}
                <br className={"framer-text"} />
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Tú,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tus"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"pacientes."}
                </span>
              </h2>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-wpj3m9"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}} data-fx-inview={"{\"text\":true,\"trigger\":\"appear\",\"initial\":{\"opacity\":0,\"y\":10,\"blur\":5},\"transition\":{\"type\":\"spring\",\"stiffness\":80,\"damping\":30,\"mass\":1,\"delay\":0.2},\"stagger\":0.1}"}>
              <h4 className={"framer-text framer-styles-preset-s85jpg"} data-styles-preset={"DYmv5HlT3"} style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-0c0c9bfa-a5d4-4782-a622-f7af259939fe, rgb(200, 200, 200))"}} data-ab={"home-subtitulo"}>
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Horas,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"mensajes,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"cobros,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"honorarios"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"y"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"cuadres"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"de"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"caja."}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Todo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"que"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"hoy"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tu"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"equipo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tiene"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"que"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"recordar,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Zensya"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"recuerda"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"y"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"resuelve"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"un"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"solo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lugar."}
                </span>
              </h4>
            </div>
          </div>
          <div className={"ssr-variant hidden-72rtr7"}>
            <div className={"framer-wpj3m9"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}} data-fx-inview={"{\"text\":true,\"trigger\":\"appear\",\"initial\":{\"opacity\":0,\"y\":10,\"blur\":5},\"transition\":{\"type\":\"spring\",\"stiffness\":80,\"damping\":30,\"mass\":1,\"delay\":0.2},\"stagger\":0.1}"}>
              <h4 className={"framer-text framer-styles-preset-s85jpg"} data-styles-preset={"DYmv5HlT3"} style={{"--framer-text-alignment":"center","--framer-text-color":"var(--token-0c0c9bfa-a5d4-4782-a622-f7af259939fe, rgb(200, 200, 200))"}} data-ab={"home-subtitulo"}>
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Horas,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"mensajes,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"cobros,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"honorarios"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"y"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"cuadres"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"de"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"caja."}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Todo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"que"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"hoy"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tu"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"equipo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"tiene"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"que"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"recordar,"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"Zensya"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"recuerda"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"y"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"resuelve"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"en"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"un"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"solo"}
                </span>
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","filter":"blur(5px)","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {"lugar."}
                </span>
              </h4>
            </div>
          </div>
        </div>
        <div className={"framer-1seqvbp"}>
          <div className={"ssr-variant"}>
            <div className={"framer-18y1blc-container"} style={{"opacity":"0.001","transform":"translateY(150px)"}} data-fx-appear={"{\"default\":{\"initial\":{\"opacity\":0.001,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"x\":0,\"y\":150},\"animate\":{\"opacity\":1,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"transition\":{\"damping\":25,\"delay\":0.6,\"mass\":2,\"stiffness\":80,\"type\":\"spring\"},\"x\":0,\"y\":0}},\"1lq1kow\":{\"initial\":{\"opacity\":0.001,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"x\":0,\"y\":150},\"animate\":{\"opacity\":1,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"transition\":{\"damping\":25,\"delay\":0.6,\"mass\":2,\"stiffness\":80,\"type\":\"spring\"},\"x\":0,\"y\":0}},\"y1d3ms\":{\"initial\":{\"opacity\":0.001,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"x\":0,\"y\":150},\"animate\":{\"opacity\":1,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"transition\":{\"damping\":25,\"delay\":0.6,\"mass\":2,\"stiffness\":80,\"type\":\"spring\"},\"x\":0,\"y\":0}}}"}>
              <div className={"framer-kW5Rt framer-jZ0Z2 framer-y9919p framer-v-y9919p"} data-framer-name={"Solid_Button"} data-highlight={"true"} tabIndex={"0"} style={{"--border-bottom-width":"0px","--border-color":"rgba(0, 0, 0, 0)","--border-left-width":"0px","--border-right-width":"0px","--border-style":"solid","--border-top-width":"0px","backgroundColor":"var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(255, 99, 20))","height":"100%","borderBottomLeftRadius":"999px","borderBottomRightRadius":"999px","borderTopLeftRadius":"999px","borderTopRightRadius":"999px"}}>
                <div className={"framer-9c8jcg"}>
                  <div className={"framer-6immyi"} data-framer-name={"1st Stage"}>
                    <div className={"framer-1um21jk"} data-framer-component-type={"RichTextContainer"} style={{"--extracted-r6o4lv":"var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5))","--framer-link-text-color":"rgb(0, 153, 255)","--framer-link-text-decoration":"underline","transform":"none"}}>
                      <p className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5)))"}} data-ab={"home-boton-principal"}>
                        {"Comenzar"}
                      </p>
                    </div>
                  </div>
                  <div className={"framer-i8b4uw"} data-framer-name={"2nd Stage"}>
                    <div className={"framer-1kscuo2"} data-framer-component-type={"RichTextContainer"} style={{"--extracted-r6o4lv":"var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5))","--framer-link-text-color":"rgb(0, 153, 255)","--framer-link-text-decoration":"underline","transform":"none"}}>
                      <p className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5)))"}} data-ab={"home-boton-principal"}>
                        {"Comenzar"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"ssr-variant"}>
            <div className={"framer-3p5un8-container"} style={{"opacity":"0.001","transform":"translateY(150px)"}} data-fx-appear={"{\"default\":{\"initial\":{\"opacity\":0.001,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"x\":0,\"y\":150},\"animate\":{\"opacity\":1,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"transition\":{\"damping\":25,\"delay\":0.6,\"mass\":2,\"stiffness\":80,\"type\":\"spring\"},\"x\":0,\"y\":0}},\"1lq1kow\":{\"initial\":{\"opacity\":0.001,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"x\":0,\"y\":150},\"animate\":{\"opacity\":1,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"transition\":{\"damping\":25,\"delay\":0.6,\"mass\":2,\"stiffness\":80,\"type\":\"spring\"},\"x\":0,\"y\":0}},\"y1d3ms\":{\"initial\":{\"opacity\":0.001,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"x\":0,\"y\":150},\"animate\":{\"opacity\":1,\"rotate\":0,\"rotateX\":0,\"rotateY\":0,\"scale\":1,\"skewX\":0,\"skewY\":0,\"transition\":{\"damping\":25,\"delay\":0.6,\"mass\":2,\"stiffness\":80,\"type\":\"spring\"},\"x\":0,\"y\":0}}}"}>
              <div className={"framer-kW5Rt framer-jZ0Z2 framer-y9919p framer-v-8piiop"} data-framer-name={"Outline-Button"} data-highlight={"true"} data-border={"true"} tabIndex={"0"} style={{"--border-bottom-width":"1px","--border-color":"var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(80, 201, 213))","--border-left-width":"1px","--border-right-width":"1px","--border-style":"solid","--border-top-width":"1px","backgroundColor":"rgba(255, 255, 255, 0)","height":"100%","borderBottomLeftRadius":"999px","borderBottomRightRadius":"999px","borderTopLeftRadius":"999px","borderTopRightRadius":"999px"}}>
                <div className={"framer-9c8jcg"}>
                  <div className={"framer-6immyi"} data-framer-name={"1st Stage"}>
                    <div className={"framer-1um21jk"} data-framer-component-type={"RichTextContainer"} style={{"--extracted-r6o4lv":"var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(80, 201, 213))","--framer-link-text-color":"rgb(0, 153, 255)","--framer-link-text-decoration":"underline","transform":"none"}}>
                      <p className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(80, 201, 213)))"}} data-ab={"home-boton-secundario"}>
                        {"Solicitar demo"}
                      </p>
                    </div>
                  </div>
                  <div className={"framer-i8b4uw"} data-framer-name={"2nd Stage"}>
                    <div className={"framer-1kscuo2"} data-framer-component-type={"RichTextContainer"} style={{"--extracted-r6o4lv":"var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(80, 201, 213))","--framer-link-text-color":"rgb(0, 153, 255)","--framer-link-text-decoration":"underline","transform":"none"}}>
                      <p className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(80, 201, 213)))"}} data-ab={"home-boton-secundario"}>
                        {"Solicitar demo"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={"framer-vg3zuq"} data-framer-name={"Image"} style={{"opacity":"0.001","transform":"translateY(150px)"}} data-fx-appear={"{\"initial\":{\"opacity\":0.001,\"x\":0,\"y\":150},\"animate\":{\"opacity\":1,\"x\":0,\"y\":0,\"transition\":{\"damping\":25,\"delay\":0.6,\"mass\":2,\"stiffness\":80,\"type\":\"spring\"}}}"}>
        <div className={"framer-14z0khd"} data-framer-name={"MacBook Air M3/Midnight"}>
          <div data-framer-component-type={"SVG"} data-framer-name={"Body Part"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-fu64sk"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
            <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
              <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 1106 33"}>
                <use href={"#svg1539733268_6813"} />
              </svg>
            </div>
          </div>
          <div className={"framer-1tw1qrz"} data-framer-name={"Screen Part"}>
            <div data-framer-component-type={"SVG"} data-framer-name={"Screen Border Color"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-84fgp4"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
              <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 927 638"}>
                  <use href={"#svg1132222987_364"} />
                </svg>
              </div>
            </div>
            <div data-framer-component-type={"SVG"} data-framer-name={"Border Fixes"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-1sciznc"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
              <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 927 31"}>
                  <use href={"#svg-1067125811_2421"} />
                </svg>
              </div>
            </div>
            <div data-framer-component-type={"SVG"} data-framer-name={"Screen Background Support"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-3gy9o0"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
              <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 915 630"}>
                  <use href={"#svg23029212_379"} />
                </svg>
              </div>
            </div>
            <div data-framer-component-type={"SVG"} data-framer-name={"Screen Bottom Bar"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-1chi131"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
              <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 915 28"}>
                  <use href={"#svg2121108164_1761"} />
                </svg>
              </div>
            </div>
            <div data-framer-component-type={"SVG"} data-framer-name={"Screen Border"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-1hggdtk"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
              <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 921 636"}>
                  <use href={"#svg1995394501_1972"} />
                </svg>
              </div>
            </div>
            <div className={"framer-rcglnn"} data-framer-name={"Screen"}>
              <div className={"framer-wbv00a"} data-framer-name={"Screen Mask (Replace Here)"}>
                <div className={"framer-2eyvox"} data-framer-name={"Replace Tool"}>
                  <div className={"ssr-variant"}>
                    <div className={"framer-16som72"} data-framer-name={"Midnight"} style={{"transform":"translateX(-50%)"}}>
                      <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper={"true"}>
                        <img width={"2048"} height={"2048"} src={"/framer-assets/00.jpg"} alt={""} style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"ssr-variant"}>
                  <div className={"framer-1s79wps"} data-framer-name={"image 2078"}>
                    <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper={"true"}>
                      <img width={"2880"} height={"2048"} src={heroSrc()} loading={"eager"} fetchPriority={"high"} decoding={"sync"} data-fx-light={"/framer-assets/hero-light.webp"} data-fx-dark={"/framer-assets/hero-dark.webp"} alt={"Panel de Zensya"} style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"framer-xcp2ul"} data-framer-name={"Appointment"}>
          <div className={"framer-1diyx1z"} data-border={"true"} data-framer-name={"Rectangle 3463285"} />
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-hsjnhd"} data-framer-name={"Appointments"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTYwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"11.84px","--framer-font-weight":"600","--framer-line-height":"17.75px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"Citas"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-hsjnhd"} data-framer-name={"Appointments"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTYwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"4px","--framer-font-weight":"600","--framer-line-height":"6.254634152924347px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"Citas"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-hsjnhd"} data-framer-name={"Appointments"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTYwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9px","--framer-font-weight":"600","--framer-line-height":"13.148148148148147px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"Citas"}
              </p>
            </div>
          </div>
          <div className={"framer-wq7gkw"} data-framer-name={"Button"}>
            <div className={"framer-1pddoaz"} data-framer-name={"Huge-icon/time and date/outline/calendar 01"}>
              <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-ox6gye"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg1587305133_446"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-ox6gye"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg1837406024_434"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-ox6gye"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg-2138538076_431"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-179ilmp"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg-702835784_291"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-179ilmp"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg1116818110_289"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-179ilmp"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg-100403847_293"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
                <div data-framer-component-type={"SVG"} data-framer-name={"Vector 2523"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-hnyos4"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","backgroundSize":"100% 100%","backgroundImage":"url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 11 1%22></svg>')"}} />
              </div>
              <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} data-framer-name={"Vector 2523"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-hnyos4"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","backgroundSize":"100% 100%","backgroundImage":"url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 3.88 0.35%22></svg>')"}} />
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} data-framer-name={"Vector 2523"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-hnyos4"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","backgroundSize":"100% 100%","backgroundImage":"url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 8.15 0.74%22></svg>')"}} />
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-u3u80j"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg898646285_298"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-u3u80j"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg1570860274_290"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-u3u80j"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg-1298154587_294"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-o1xcsa"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg898646285_298"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-o1xcsa"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg1570860274_290"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
                <div data-framer-component-type={"SVG"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-o1xcsa"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0"}}>
                  <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
                    <svg style={{"width":"100%","height":"100%","overflow":"visible"}}>
                      <use href={"#svg-1298154587_294"} />
                    </svg>
                  </div>
                </div>
              </div>
              <div className={"framer-gh14ha"} data-framer-name={"Ellipse 418"} />
              <div className={"framer-1cidhfk"} data-framer-name={"Ellipse 419"} />
              <div className={"framer-1479a4x"} data-framer-name={"Ellipse 421"} />
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1kkfd36"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTYwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"600","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"Julio, 2023"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1kkfd36"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTYwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"600","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"Julio, 2023"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1kkfd36"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTYwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"600","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"Julio, 2023"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-19xyrvj"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"3"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-19xyrvj"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"3"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-19xyrvj"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"3"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1dbqabp"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"10"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1dbqabp"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"10"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1dbqabp"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"10"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-18qot6y"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"17"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-18qot6y"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"17"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-18qot6y"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"17"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-dwyz8z"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"24"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-dwyz8z"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"24"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-dwyz8z"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"24"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-4xetlw"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"1"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-4xetlw"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"1"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-4xetlw"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"1"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1szaoba"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"4"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1szaoba"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"4"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1szaoba"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"4"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-187mpsf"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"11"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-187mpsf"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"11"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-187mpsf"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"11"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1wfzd7n"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"18"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1wfzd7n"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"18"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1wfzd7n"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"18"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-acsop9"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"25"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-acsop9"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"25"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-acsop9"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"25"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1782r7h"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"2"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1782r7h"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"2"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1782r7h"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"2"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1fe1lqv"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"5"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1fe1lqv"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"5"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1fe1lqv"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"5"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1n1kemx"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"12"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1n1kemx"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"12"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1n1kemx"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"12"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-m0d3f4"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"19"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-m0d3f4"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"19"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-m0d3f4"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"19"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-16okg2b"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"26"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-16okg2b"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"26"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-16okg2b"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"26"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1k12729"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"6"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1k12729"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"6"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1k12729"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"6"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1l1xc2v"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"13"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1l1xc2v"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"13"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1l1xc2v"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"13"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-phky9z"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"20"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-phky9z"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"20"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-phky9z"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"20"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-110mn68"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"27"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-110mn68"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"27"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-110mn68"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"27"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1q5hi6d"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"7"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1q5hi6d"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"7"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1q5hi6d"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"7"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-15kywhm"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"14"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-15kywhm"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"14"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-15kywhm"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"14"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-15oiu08"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"21"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-15oiu08"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"21"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-15oiu08"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"21"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-lo5x1m"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"28"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-lo5x1m"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"28"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-lo5x1m"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"28"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-14np4zg"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"8"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-14np4zg"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"8"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-14np4zg"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"8"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1rmezfn"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"15"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1rmezfn"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"15"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1rmezfn"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"15"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-70dl79"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"22"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-70dl79"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"22"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-70dl79"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"22"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-11ddhku"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"29"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-11ddhku"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"29"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-11ddhku"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"29"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-kbs0fg"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"9"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-kbs0fg"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"9"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-kbs0fg"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"9"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1qie62l"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"16"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1qie62l"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"16"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1qie62l"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"16"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1v9m92l"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"23"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1v9m92l"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"23"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1v9m92l"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"23"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-guwx6h"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"30"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-guwx6h"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"30"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-guwx6h"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-alignment":"center","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"30"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1nkncr7"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"D"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1nkncr7"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"D"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1nkncr7"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"D"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-by7ire"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"L"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-by7ire"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"L"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-by7ire"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"L"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-bg2eag"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"M"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-bg2eag"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"M"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-bg2eag"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"M"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1g4bs2i"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"X"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1g4bs2i"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"X"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1g4bs2i"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"X"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-j3dgim"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"J"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-j3dgim"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"J"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-j3dgim"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"J"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1ht9avr"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"V"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1ht9avr"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"V"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1ht9avr"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"V"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
            <div className={"framer-1efeapt"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"9.47px","--framer-font-weight":"300","--framer-line-height":"14.2px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"S"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
            <div className={"framer-1efeapt"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"5.003707322339478px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"S"}
              </p>
            </div>
          </div>
          <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
            <div className={"framer-1efeapt"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
              <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"7px","--framer-font-weight":"300","--framer-line-height":"10.518518518518517px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                {"S"}
              </p>
            </div>
          </div>
          <div data-framer-component-type={"SVG"} data-framer-name={"Button"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-1qwsztf"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
            <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
              <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 21 21"}>
                <use href={"#svg52319212_418"} />
              </svg>
            </div>
          </div>
          <div data-framer-component-type={"SVG"} data-framer-name={"Button"} parentsize={"0"} _constraints={"[object Object]"} rotation={"0"} shadows className={"framer-10o2q00"} aria-hidden={"true"} style={{"imageRendering":"pixelated","flexShrink":"0","fill":"rgba(0,0,0,1)","color":"rgba(0,0,0,1)"}}>
            <div className={"svgContainer"} style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
              <svg style={{"width":"100%","height":"100%"}} viewBox={"0 0 21 21"}>
                <use href={"#svg1872418179_406"} />
              </svg>
            </div>
          </div>
          <div className={"framer-c8ly5k"} data-framer-name={"Frame 1000001127"}>
            <div className={"framer-25stol"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-1jrmd25"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-rjx7yv"} data-framer-name={"Frame 1000001128"}>
            <div className={"framer-c37803"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-bf2l5e"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-hx3dco"} data-framer-name={"Frame 1000001129"}>
            <div className={"framer-18sxw7p"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-3drhuo"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-1xdd51w"} data-framer-name={"Frame 1000001130"}>
            <div className={"framer-ud3djf"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-edtumu"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-110xjie"} data-framer-name={"Frame 1000001131"}>
            <div className={"framer-1f1ohfx"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-32832o"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-1vqdj6x"} data-framer-name={"Frame 1000001132"}>
            <div className={"framer-1oyhx4n"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-yau8le"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-1nkn12q"} data-framer-name={"Frame 1000001133"}>
            <div className={"framer-vdmegh"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-11yleb6"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-1ber92l"} data-framer-name={"Frame 1000001134"}>
            <div className={"framer-qy4izd"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-g36d9b"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-wpt4f6"} data-framer-name={"Frame 1000001135"}>
            <div className={"framer-1nhdg4b"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-1e9u1t8"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-i21l84"} data-framer-name={"Frame 1000001136"}>
            <div className={"framer-x6ie3"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-d5w701"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-1u1ks4g"} data-framer-name={"Frame 1000001137"}>
            <div className={"framer-bcb01y"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-1ad6aim"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-1elo1xg"} data-framer-name={"Frame 1000001138"}>
            <div className={"framer-14dv127"} data-framer-name={"Ellipse 1194"} />
            <div className={"framer-rcx959"} data-framer-name={"Ellipse 1195"} />
          </div>
          <div className={"framer-dz0x4n"} data-framer-name={"Frame 1000001141"}>
            <div className={"framer-immsq3"} data-framer-name={"Frame 1000001139"}>
              <div className={"framer-acpudn"} data-framer-name={"Ellipse 1194"} />
              <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
                <div className={"framer-1kw79oe"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
                  <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"8.29px","--framer-font-weight":"300","--framer-line-height":"13.02px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                    {"Cita"}
                  </p>
                </div>
              </div>
              <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
                <div className={"framer-1kw79oe"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
                  <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"4.587906291328169px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                    {"Cita"}
                  </p>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
                <div className={"framer-1kw79oe"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
                  <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"6px","--framer-font-weight":"300","--framer-line-height":"9.644444444444444px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                    {"Cita"}
                  </p>
                </div>
              </div>
            </div>
            <div className={"framer-1dpad1o"} data-framer-name={"Frame 1000001140"}>
              <div className={"framer-1k09muh"} data-framer-name={"Ellipse 1196"} />
              <div className={"ssr-variant hidden-1lq1kow hidden-y1d3ms"}>
                <div className={"framer-1ejwg2t"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
                  <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"8.29px","--framer-font-weight":"300","--framer-line-height":"13.02px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                    {"Reunión"}
                  </p>
                </div>
              </div>
              <div className={"ssr-variant hidden-y1d3ms hidden-72rtr7"}>
                <div className={"framer-1ejwg2t"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
                  <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"3px","--framer-font-weight":"300","--framer-line-height":"4.587906291328169px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                    {"Reunión"}
                  </p>
                </div>
              </div>
              <div className={"ssr-variant hidden-1lq1kow hidden-72rtr7"}>
                <div className={"framer-1ejwg2t"} data-framer-name={"Hello, Derek Doyle"} data-framer-component-type={"RichTextContainer"} style={{"justifyContent":"center","transform":"none"}}>
                  <p style={{"--font-selector":"R0Y7TGV4ZW5kLTMwMA==","--framer-font-family":"\"Lexend\", \"Lexend Placeholder\", sans-serif","--framer-font-size":"6px","--framer-font-weight":"300","--framer-line-height":"9.644444444444444px","--framer-text-color":"rgb(var(--fx-ink-rgb))"}} className={"framer-text"}>
                    {"Reunión"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
