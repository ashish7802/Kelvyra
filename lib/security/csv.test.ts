import { describe, it, expect } from 'vitest';
import { sanitizeCsvCell, generateSanitizedCsv } from './csv';

describe('sanitizeCsvCell', () => {
  it('neutralizes formula injection characters (=, +, -, @, tab, return)', () => {
    expect(sanitizeCsvCell('=SUM(A1:A10)')).toBe('"\'=SUM(A1:A10)"');
    expect(sanitizeCsvCell('+cmd|')).toBe('"\' +cmd|"'.replace(' ', ''));
    expect(sanitizeCsvCell('-100')).toBe('"\' -100"'.replace(' ', ''));
    expect(sanitizeCsvCell('@IMPORT')).toBe('"\'@IMPORT"');
  });

  it('escapes inner double quotes properly per RFC 4180', () => {
    expect(sanitizeCsvCell('Hello "World"')).toBe('"Hello ""World"""');
  });

  it('handles null and undefined safely', () => {
    expect(sanitizeCsvCell(null)).toBe('""');
    expect(sanitizeCsvCell(undefined)).toBe('""');
  });
});

describe('generateSanitizedCsv', () => {
  it('generates a compliant CSV table with headers and escaped rows', () => {
    const headers: { key: 'name' | 'formula'; label: string }[] = [
      { key: 'name', label: 'Prospect Name' },
      { key: 'formula', label: 'Dangerous Input' },
    ];
    const data = [
      { name: 'John Doe', formula: '=cmd|\'/C calc\'!A0' },
      { name: 'Jane "Engineer"', formula: 'Safe Value' },
    ];

    const result = generateSanitizedCsv(headers, data);
    expect(result).toContain('"Prospect Name","Dangerous Input"');
    expect(result).toContain('"\'=cmd|\'/C calc\'!A0"');
    expect(result).toContain('"Jane ""Engineer"""');
  });
});
