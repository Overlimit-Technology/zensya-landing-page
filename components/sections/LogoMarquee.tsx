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
    <section className="relative -mt-14 overflow-hidden bg-transparent pb-16 pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(234,247,245,0)_0%,rgba(255,255,255,0.18)_62%,rgba(255,255,255,0)_100%)]" />
      <div className="container mx-auto px-6">
        <p className="mb-8 text-center text-slate-500">
          Únete a las clínicas que decidieron mejorar su gestión
        </p>

        <div className="relative overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="mx-8 inline-flex items-center px-2 py-3"
              >
                <span className="text-[2rem] font-semibold tracking-[-0.02em] text-slate-400/80">{logo}</span>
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
