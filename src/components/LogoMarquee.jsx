import './LogoMarquee.css';

const logos = [
  { name: 'Udemy', src: '/assets/logos/udemy.svg' },
  { name: 'Zendesk', src: '/assets/logos/zendesk.svg' },
  { name: 'Monday', src: '/assets/logos/monday.svg' },
  { name: 'Slack', src: '/assets/logos/slack.svg' },
  { name: 'Oracle', src: '/assets/logos/oracle.svg' },
];

export default function LogoMarquee() {
  return (
    <section
      aria-label="Empresas que nos inspiran"
      className="group w-full overflow-hidden py-8! [container-type:inline-size] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] md:py-12!"
    >
      <div className="flex w-max animate-[marquee_25s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="m-0 flex w-[max(100cqw,60rem)] shrink-0 list-none items-center justify-around gap-12 px-6!"
          >
            {logos.map((logo) => (
              <li key={logo.name} className="flex h-12 w-32 shrink-0 items-center justify-center">
                <img
                  src={logo.src}
                  alt={copy === 0 ? logo.name : ''}
                  className="h-8 w-32 object-contain"
                  width="128"
                  height="32"
                  draggable={false}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
