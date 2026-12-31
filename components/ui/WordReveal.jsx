// Brings a headline in word by word. Pure CSS, so it starts before the page's
// scripts load. `accent` words get the serif lime style.
export default function WordReveal({ text, accent, accentClassName = "accent text-lime", step = 0.09 }) {
  const words = text.split(" ").map((word) => ({ word }));
  if (accent) words.push(...accent.split(" ").map((word) => ({ word, accent: true })));
  return words.map(({ word, accent: isAccent }, i) => (
    <span key={`${word}-${i}`}>
      <span className={`inline-block animate-rise ${isAccent ? accentClassName : ""}`} style={{ animationDelay: `${i * step}s` }}>
        {word}
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}
