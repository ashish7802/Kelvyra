/**
 * Escapes a cell value to prevent CSV Formula Injection (CWE-1236).
 * Prepends a single quote if the value begins with formula characters (=, +, -, @, \t, \r).
 * Wraps values with commas, quotes, or newlines in standard RFC 4180 quotes.
 */
export function sanitizeCsvCell(val: unknown): string {
  if (val === null || val === undefined) {
    return '""';
  }

  let str = String(val);

  // If starts with formula trigger characters, prepend single quote
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }

  // Escape inner double quotes
  const escaped = str.replace(/"/g, '""');

  return `"${escaped}"`;
}

/**
 * Converts an array of objects into a sanitized CSV string.
 */
export function generateSanitizedCsv<T extends Record<string, unknown>>(
  headers: { key: keyof T; label: string }[],
  data: T[]
): string {
  const headerRow = headers.map(h => sanitizeCsvCell(h.label)).join(',');
  const rows = data.map(item =>
    headers.map(h => sanitizeCsvCell(item[h.key])).join(',')
  );

  return [headerRow, ...rows].join('\r\n');
}
