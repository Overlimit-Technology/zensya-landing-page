'use client';

export default function LogoMarquee() {
  const logos = [
    'Clínica San Juan',
    'Hospital Central',
    'Signum',
    'Vectra Health',
    'Optimed',
  ];

  return (
    <section className="border-y border-sky-100/80 py-16">
      <div className="container mx-auto px-6">
        <p className="mb-8 text-center text-slate-500">
          Únete a las clínicas que decidieron mejorar su gestión
        </p>

        <div className="relative overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="mx-8 inline-block rounded-2xl border border-white/80 bg-white/90 px-8 py-4 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-sm"
              >
                <span className="text-xl font-semibold text-slate-400">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
