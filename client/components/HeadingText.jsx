// Young Serif (the heading font) has old-style digits that look out of
// place, so number runs such as "3", "#12" or "₹3,510.00" inside a heading
// are set in Merriweather (`font-sans`) while the letters keep Young Serif.
// Anything that isn't a string or number is returned unchanged.
const NUMBER_RUN = /([#₹]?\d[\d,.:]*)/;

export default function HeadingText({ children }) {
  if (typeof children !== "string" && typeof children !== "number") {
    return children;
  }
  return String(children)
    .split(NUMBER_RUN)
    .map((part, index) =>
      index % 2 === 1 ? (
        <span key={index} className="font-sans">
          {part}
        </span>
      ) : (
        part
      ),
    );
}
