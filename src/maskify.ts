/**
 * Masks a value so that only the last characters remain visible.
 * Throws on negative visibility or empty mask characters to keep API honest.
 */
export function maskify(
  value: string | number | bigint,
  visibleDigits = 4,
  maskChar = "#",
): string {
  if (visibleDigits < 0) {
    throw new RangeError("visibleDigits must be zero or greater");
  }

  if (maskChar.length === 0) {
    throw new RangeError("maskChar must not be empty");
  }

  const normalized = String(value);
  if (normalized.length <= visibleDigits) {
    return normalized;
  }

  if (visibleDigits === 0) {
    return maskChar.repeat(normalized.length);
  }

  const maskedLength = Math.max(normalized.length - visibleDigits, 0);
  const mask = maskChar.repeat(maskedLength);
  const visible = normalized.slice(-visibleDigits);

  return `${mask}${visible}`;
}
