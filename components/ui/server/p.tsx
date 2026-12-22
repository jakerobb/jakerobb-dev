import React from "react";

type PProps = {
  className?: string
  children: React.ReactNode
};

// A <p> component that ensures proper spacing around text. It adds a space before and after the text if it doesn't
// start or end with a terminal character. This ensures that when one line ends with text and the next line starts with
// a non-text element (e.g. a link), we still render a space between them -- JSX otherwise collapses that whitespace and
// the elements run together on the rendered page.
export default function P({className, children}: PProps) {
  const terminalCharacters = "?!.,;)";
  const initialCharacters = "()";
  const spacedChildren = React.Children.toArray(children).map((child) => {
    if (typeof child === "string") {
      let text = child.trim().replaceAll("\n", " ");
      if (!initialCharacters.includes(text.slice(-1))) {
        text += " ";
      }
      if (!terminalCharacters.includes(text.slice(0, 1))) {
        text = " " + text;
      }

      return text;
    }
    return child;
  });

  return <p className={className}>{spacedChildren}</p>;
}
