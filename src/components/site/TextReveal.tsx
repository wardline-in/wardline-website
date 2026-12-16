import { Fragment, type CSSProperties } from "react";

/**
 * Heading text whose words rise in one after another. Pure CSS (.tr-word in styles.css), so it
 * starts at first paint with no hydration flash; inside a pending `Reveal` it waits for the reveal.
 */
export function TextReveal({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="tr-word" style={{ "--i": i } as CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
