export interface D2Identifier {
  id: string;
  label: string;
}

const RESERVED_WORDS = new Set([
  'class',
  'direction',
  'shape',
  'style',
]);

export function splitOnFirst(input: string, delimiter: string): [string, string | undefined] {
  const index = input.indexOf(delimiter);
  if (index === -1) {
    return [input, undefined];
  }

  return [input.slice(0, index), input.slice(index + delimiter.length)];
}

export function toD2Identifier(label: string, fallbackPrefix: string, index: number): D2Identifier {
  const normalizedLabel = normalizeWhitespace(label);
  const base = normalizedLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const safeBase = base.length > 0 ? base : `${fallbackPrefix}_${index + 1}`;
  const id = RESERVED_WORDS.has(safeBase) ? `${fallbackPrefix}_${safeBase}_${index + 1}` : safeBase;

  return {
    id,
    label: normalizedLabel || `${fallbackPrefix} ${index + 1}`,
  };
}

export function quoteD2String(value: string): string {
  return JSON.stringify(normalizeWhitespace(value));
}

export function normalizeWhitespace(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}
