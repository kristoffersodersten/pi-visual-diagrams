/**
 * D2 Flowchart Generator
 * Generates D2 syntax for flowchart diagrams
 */

import { quoteD2String, toD2Identifier } from './shared.js';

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
  const validSteps = steps
    .map((step) => step.trim())
    .filter((step) => step.length > 0);

  if (validSteps.length === 0) {
    return '// No steps provided';
  }

  const lines: string[] = [];
  const { direction = 'down' } = options;

  // Add direction if not default
  if (direction !== 'down') {
    lines.push(`direction: ${direction}`);
    lines.push('');
  }

  const nodeRefs = validSteps.map((step, index) => toD2Identifier(step, 'step', index));

  for (const node of nodeRefs) {
    lines.push(`${node.id}: ${quoteD2String(node.label)}`);
  }

  lines.push('');

  if (nodeRefs.length === 1) {
    lines.push(nodeRefs[0].id);
  } else {
    const connections = nodeRefs.map((step) => step.id).join(' -> ');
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
  const validSteps = steps
    .map((step) => ({ ...step, name: step.name.trim() }))
    .filter((step) => step.name.length > 0);

  if (validSteps.length === 0) {
    return '// No steps provided';
  }

  const lines: string[] = [];
  const nodeRefs = validSteps.map((step, index) => ({
    ...toD2Identifier(step.name, 'step', index),
    shape: step.shape?.trim(),
  }));

  for (const step of nodeRefs) {
    lines.push(`${step.id}: ${quoteD2String(step.label)}`);
  }

  lines.push('');

  for (const step of nodeRefs) {
    if (step.shape) {
      lines.push(`${step.id}.shape: ${step.shape}`);
    }
  }

  if (lines.length > 0) {
    lines.push('');
  }

  const connections = nodeRefs.map((step) => step.id).join(' -> ');
  lines.push(connections);

  return lines.join('\n');
}
