/**
 * D2 Class Diagram Generator
 * Generates D2 syntax for class diagrams
 */

import { normalizeWhitespace, quoteD2String, splitOnFirst, toD2Identifier } from './shared.js';

export interface ClassField {
  name: string;
  type?: string;
  visibility?: 'public' | 'private' | 'protected';
}

export interface ClassDefinition {
  name: string;
  fields: ClassField[];
  methods?: ClassField[];
}

/**
 * Generate D2 class diagram syntax
 * @param classes - Array of class definitions
 * @returns D2 syntax string
 */
export function generateClass(classes: ClassDefinition[]): string {
  const validClasses = classes.filter((cls) => normalizeWhitespace(cls.name).length > 0);

  if (validClasses.length === 0) {
    return '// No classes provided';
  }

  return validClasses
    .map((cls, index) => generateClassDefinition(cls, index))
    .join('\n\n');
}

/**
 * Generate a single class definition in D2 syntax
 * @param cls - Class definition
 * @returns D2 syntax for the class
 */
function generateClassDefinition(cls: ClassDefinition, index: number): string {
  const lines: string[] = [];
  const classRef = toD2Identifier(cls.name, 'class', index);

  lines.push(`${classRef.id}: ${quoteD2String(classRef.label)}`);
  lines.push(`${classRef.id}.shape: class`);
  lines.push(`${classRef.id}: |md`);

  for (const field of cls.fields) {
    const visibility = getVisibilitySymbol(field.visibility);
    const name = normalizeWhitespace(field.name);
    const type = field.type ? `: ${normalizeWhitespace(field.type)}` : '';
    if (name) {
      lines.push(`  ${visibility}${name}${type}`);
    }
  }

  if (cls.methods && cls.methods.length > 0) {
    lines.push('  ---');
    for (const method of cls.methods) {
      const visibility = getVisibilitySymbol(method.visibility);
      const name = normalizeWhitespace(method.name);
      if (name) {
        lines.push(`  ${visibility}${name}()`);
      }
    }
  }

  lines.push('|');

  return lines.join('\n');
}

/**
 * Get visibility symbol for D2
 * @param visibility - Visibility level
 * @returns Symbol prefix
 */
function getVisibilitySymbol(visibility?: ClassField['visibility']): string {
  switch (visibility) {
    case 'private':
      return '-';
    case 'protected':
      return '#';
    case 'public':
    default:
      return '+';
  }
}

/**
 * Parse class input format: "ClassName:field1,type1|field2,type2|method1,method2"
 * @param input - Pipe-separated class definitions
 * @returns Array of class definitions
 */
export function parseClassInput(input: string): ClassDefinition[] {
  if (!input || input.trim().length === 0) {
    return [];
  }

  return input
    .split('|')
    .map((classDef) => classDef.trim())
    .filter((classDef) => classDef.length > 0)
    .map((classDef) => {
      const [namePart, fieldsPart] = splitOnFirst(classDef, ':');
      const name = normalizeWhitespace(namePart);

      if (!fieldsPart) {
        return { name, fields: [] };
      }

      const fields = fieldsPart
        .split(',')
        .map((field) => field.trim())
        .filter((field) => field.length > 0)
        .map((field) => {
          const [fieldName, fieldType] = splitOnFirst(field, ':');
          return {
            name: normalizeWhitespace(fieldName),
            type: fieldType ? normalizeWhitespace(fieldType) : 'any',
          };
        });

      return { name, fields };
    });
}

/**
 * Generate class diagram from simple input
 * Format: "User:name,email|Post:id,title,content"
 * @param input - Pipe-separated class definitions
 * @returns D2 syntax string
 */
export function generateClassFromInput(input: string): string {
  const classes = parseClassInput(input);

  if (classes.length === 0) {
    return '// No classes provided';
  }

  return generateClass(classes);
}
