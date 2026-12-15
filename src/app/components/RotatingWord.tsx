"use client";

import { useEffect, useState } from "react";

const words = ["sites", "sistemas", "aplicativos", "automações"];

// Palavra rotativa do título do banner, com efeito de digitação.
export default function RotatingWord() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText("tecnologia");
      return;
    }

    const word = words[index];
    let delay = deleting ? 45 : 95;

    if (!deleting && text === word) delay = 1800;
    if (deleting && text === "") delay = 350;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((current) => (current + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <span className="text-[#5264FF]">
      {text}
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}
