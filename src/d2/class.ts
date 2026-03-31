/**
 * D2 Class Diagram Generator
 * Generates D2 syntax for class diagrams
 */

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
  if (!classes || classes.length === 0) {
    return '// No classes provided';
  }

  return classes.map((cls) => generateClassDefinition(cls)).join('\n\n');
}

/**
 * Generate a single class definition in D2 syntax
 * @param cls - Class definition
 * @returns D2 syntax for the class
 */
function generateClassDefinition(cls: ClassDefinition): string {
  const lines: string[] = [];

  lines.push(`class ${cls.name} {`);

  // Add fields
  for (const field of cls.fields) {
    const visibility = getVisibilitySymbol(field.visibility);
    const type = field.type ? `: ${field.type}` : '';
    lines.push(`  ${visibility}${field.name}${type}`);
  }

  // Add separator if we have methods
  if (cls.methods && cls.methods.length > 0) {
    lines.push('  ---');
    // Add methods
    for (const method of cls.methods) {
      const visibility = getVisibilitySymbol(method.visibility);
      lines.push(`  ${visibility}${method.name}()`);
    }
  }

  lines.push('}');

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

  return input.split('|').map((classDef) => {
    const [namePart, fieldsPart] = classDef.trim().split(':');
    const name = namePart.trim();

    if (!fieldsPart) {
      return { name, fields: [] };
    }

    const fields = fieldsPart
      .split(',')
      .filter((f) => f.trim().length > 0)
      .map((field) => {
        const [fieldName, fieldType] = field.trim().split(':');
        return {
          name: fieldName.trim(),
          type: fieldType?.trim() || 'any',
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
