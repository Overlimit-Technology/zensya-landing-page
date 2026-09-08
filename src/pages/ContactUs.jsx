import PageHero from "../components/PageHero";

const CHANNELS = [
  { title: "Teléfono", value: "+56 9 0000 0000" },
  { title: "Correo", value: "hola@zensya.com" },
  { title: "Oficina", value: "Santiago, Chile" },
];

export default function ContactUs() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Hablemos Sobre Tu Clínica"
        subtitle="Cuéntanos qué necesitas y te contactamos dentro de un día hábil."
      />

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {CHANNELS.map((c) => (
              <div key={c.title} className="bg-sky rounded-2xl p-6">
                <p className="text-ink/40 text-xs mb-1">{c.title}</p>
                <p className="font-display font-semibold text-navy text-base">{c.value}</p>
              </div>
            ))}
          </div>

          <form className="lg:col-span-3 bg-white rounded-2xl border border-navy/10 p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm text-ink/60 mb-1.5 block">Nombre</label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 rounded-xl bg-sky text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-sm text-ink/60 mb-1.5 block">Correo</label>
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  className="w-full px-4 py-3 rounded-xl bg-sky text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-ink/60 mb-1.5 block">Nombre de tu Clínica</label>
              <input
                type="text"
                placeholder="Clínica San Rafael"
                className="w-full px-4 py-3 rounded-xl bg-sky text-sm outline-none"
              />
            </div>
            <div>
              <label className="text-sm text-ink/60 mb-1.5 block">Mensaje</label>
              <textarea
                rows={5}
                placeholder="Cuéntanos qué necesitas"
                className="w-full px-4 py-3 rounded-xl bg-sky text-sm outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-mint text-navy font-medium text-sm hover:bg-mint-dark transition-colors"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
