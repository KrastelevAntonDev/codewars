import { isPangram } from "../isPangram";
import { maskify } from "../maskify";

const samples = ["4556364607935616", 1234567890123456, "Skippy", "Batman"];
for (const sample of samples) {
  const masked = maskify(sample, 4);
  console.warn(`Original: ${sample} -> Masked: ${masked}`);
}

const phrases = ["The quick brown fox jumps over the lazy dog.", "This is not a pangram."];

for (const phrase of phrases) {
  console.warn(`Phrase: ${phrase} -> Pangram: ${isPangram(phrase)}`);
}
