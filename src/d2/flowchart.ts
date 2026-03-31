/**
 * D2 Flowchart Generator
 * Generates D2 syntax for flowchart diagrams
 */

export interface FlowchartOptions {
  direction?: 'down' | 'right' | 'up' | 'left';
}

/**
 * Generate D2 flowchart syntax from steps
 * @param steps - Array of step names
 * @param options - Optional flowchart configuration
 * @returns D2 syntax string
 */
export function generateFlowchart(
  steps: string[],
  options: FlowchartOptions = {}
): string {
  if (!steps || steps.length === 0) {
    return '// No steps provided';
  }

  const lines: string[] = [];
  const { direction = 'down' } = options;

  // Add direction if not default
  if (direction !== 'down') {
    lines.push(`direction: ${direction}`);
    lines.push('');
  }

  // Generate flowchart connections
  const validSteps = steps.filter((step) => step.trim().length > 0);

  if (validSteps.length === 1) {
    lines.push(validSteps[0].trim());
  } else {
    // Create chain: A -> B -> C
    const connections = validSteps
      .map((step) => step.trim())
      .join(' -> ');
    lines.push(connections);
  }

  return lines.join('\n');
}

/**
 * Generate D2 flowchart with custom shapes
 * @param steps - Array of step objects with name and optional shape
 * @returns D2 syntax string
 */
export function generateFlowchartWithShapes(
  steps: Array<{ name: string; shape?: string }>
): string {
  const lines: string[] = [];
  const validSteps = steps.filter((step) => step.name.trim().length > 0);

  if (validSteps.length === 0) {
    return '// No steps provided';
  }

  // Generate node definitions with shapes
  for (const step of validSteps) {
    if (step.shape) {
      lines.push(`${step.name}.shape: ${step.shape}`);
    }
  }

  // Add blank line if we have shapes
  if (lines.length > 0) {
    lines.push('');
  }

  // Create connections
  const connections = validSteps
    .map((step) => step.name.trim())
    .join(' -> ');
  lines.push(connections);

  return lines.join('\n');
}
