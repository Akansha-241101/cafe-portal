// Shows numbers in the body font, because digits in the heading font look odd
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
