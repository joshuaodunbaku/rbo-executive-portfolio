import { Fragment } from "react";

/** Render editorial confirmation notes in square brackets, clearly separated from the caption. */
export function CaptionWithNotes({ children }) {
  if (typeof children !== "string") return children;

  return children.split(/(\[[^\]]+\])/g).map((part, index) => {
    const isNote = part.startsWith("[") && part.endsWith("]");
    return (
      <Fragment key={`${index}-${part}`}>
        {isNote ? <span style={{ color: "#c0392b" }}>{part}</span> : part}
      </Fragment>
    );
  });
}
