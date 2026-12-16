import { useEffect, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useTypewriter(words: string[], typeMs = 70, deleteMs = 38, pauseMs = 1500): string {
  const reduced = prefersReducedMotion();
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const word = words[index % words.length];
    const atEnd = !deleting && text === word;
    const delay = atEnd ? pauseMs : deleting ? deleteMs : typeMs;

    const timer = setTimeout(() => {
      if (atEnd) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        return setIndex((i) => (i + 1) % words.length);
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduced, typeMs, deleteMs, pauseMs]);

  return reduced ? words[0] : text;
}
