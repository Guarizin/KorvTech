const technologies = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'JavaScript',
  'Tailwind CSS',
  'HTML5',
  'CSS3',
  'Vite',
  'Git',
  'GitHub',
  'Figma',
];

export default function TechMarquee() {
  const items = [...technologies, ...technologies];

  return (
    <div className="marquee-wrapper">
      <div className="marquee-fade marquee-fade-left" />
      <div className="marquee-fade marquee-fade-right" />

      <div className="marquee-track">
        {items.map((tech, index) => (
          <div className="marquee-item" key={`${tech}-${index}`}>
            <span className="marquee-dot" />
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
