import { Fragment, useMemo } from 'react';
import { tokenizeWithGlossary } from '../data/scholarlyTerms';
import { FiqhTermTooltip, OPEN_TERIMLER_SOZLUGU_EVENT } from './FiqhTermTooltip';

export { FiqhTermTooltip, OPEN_TERIMLER_SOZLUGU_EVENT };

interface GlossaryTextProps {
  text: string;
  enabled?: boolean;
  /**
   * Optional flag to skip highlighting a token that starts at index 0
   * (useful for paragraphs styled with CSS ::first-letter drop-cap).
   */
  preserveDropCap?: boolean;
}

/**
 * Automatically scans scholarly fiqh text for recognized legal terms and wraps
 * each match in the hover-first FiqhTermTooltip component.
 */
export function GlossaryText({
  text,
  enabled = true,
  preserveDropCap = false,
}: GlossaryTextProps) {
  const tokens = useMemo(() => {
    if (!enabled) return null;
    return tokenizeWithGlossary(text);
  }, [text, enabled]);

  if (!enabled || !tokens) {
    return <>{text}</>;
  }

  return (
    <>
      {tokens.map((token, idx) => {
        if (token.kind === 'text' || (preserveDropCap && idx === 0)) {
          return <Fragment key={idx}>{token.text}</Fragment>;
        }
        return (
          <FiqhTermTooltip
            key={`${token.entry.id}-${idx}`}
            surface={token.text}
            entry={token.entry}
          />
        );
      })}
    </>
  );
}
