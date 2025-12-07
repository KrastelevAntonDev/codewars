const FULL_MASK = (1 << 26) - 1;
const LOWERCASE_A = "a".charCodeAt(0);
const LOWERCASE_Z = "z".charCodeAt(0);

/**
 * Checks whether a phrase contains every ASCII letter at least once.
 * Non-letters are ignored and detection short-circuits as soon as all letters are seen.
 */
export function isPangram(phrase: string): boolean {
  let seenMask = 0;

  for (let index = 0; index < phrase.length; index += 1) {
    const code = phrase.charCodeAt(index);

    // Fast-path for ASCII letters only.
    if (code >= LOWERCASE_A && code <= LOWERCASE_Z) {
      seenMask |= 1 << (code - LOWERCASE_A);
    } else if (code >= 65 && code <= 90) {
      // Uppercase A-Z
      seenMask |= 1 << (code - 65);
    } else {
      continue;
    }

    if (seenMask === FULL_MASK) {
      return true;
    }
  }

  return seenMask === FULL_MASK;
}
