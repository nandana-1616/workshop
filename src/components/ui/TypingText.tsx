import { useEffect, useState } from 'react';

interface TypingTextProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

export function TypingText({
  phrases,
  typingSpeed = 68,
  deletingSpeed = 38,
  pauseDuration = 1700,
  className = '',
}: TypingTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentPhrase.slice(0, displayText.length + 1);
          setDisplayText(next);
          if (next === currentPhrase) {
            setIsDeleting(true);
          }
        } else {
          const next = currentPhrase.slice(0, Math.max(0, displayText.length - 1));
          setDisplayText(next);
          if (next === '') {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % phrases.length);
          }
        }
      },
      !isDeleting && displayText === currentPhrase
        ? pauseDuration
        : isDeleting
          ? deletingSpeed
          : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [
    displayText,
    isDeleting,
    phraseIndex,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayText}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.15em] w-[2px] animate-pulse bg-sky-400"
      />
    </span>
  );
}

