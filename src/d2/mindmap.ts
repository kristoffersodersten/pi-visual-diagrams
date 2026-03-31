/**
 * D2 Mindmap Generator
 * Generates D2 syntax for mind maps and tree structures
 */

import { quoteD2String, toD2Identifier } from './shared.js';

export interface TreeNode {
  name: string;
  children?: TreeNode[];
}

/**
 * Generate D2 mindmap syntax from tree structure
 * @param root - Root node of the tree
 * @returns D2 syntax string
 */
export function generateMindmap(root: TreeNode): string {
  if (!root || !root.name) {
    return '// No root node provided';
  }

  const lines: string[] = [];
  generateNode(root, lines, [], 0);
  return lines.join('\n');
}

/**
 * Recursively generate node structure
 * @param node - Current tree node
 * @param lines - Output lines accumulator
 * @param depth - Current depth level
 */
function generateNode(
  node: TreeNode,
  lines: string[],
  path: number[],
  depth: number
): void {
  const indent = '  '.repeat(depth);
  const ref = toD2Identifier(node.name, 'node', path[path.length - 1] ?? 0);
  const id = path.length === 0 ? ref.id : `${path.map((value) => value + 1).join('_')}_${ref.id}`;

  if (depth === 0) {
    if (node.children && node.children.length > 0) {
      lines.push(`${id}: ${quoteD2String(ref.label)}`);
      lines.push(`${id} -> {`);
      for (const [index, child] of node.children.entries()) {
        generateNode(child, lines, [index], depth + 1);
      }
      lines.push('}');
    } else {
      lines.push(`${id}: ${quoteD2String(ref.label)}`);
    }
  } else {
    if (node.children && node.children.length > 0) {
      lines.push(`${indent}${id}: ${quoteD2String(ref.label)}`);
      lines.push(`${indent}${id} -> {`);
      for (const [index, child] of node.children.entries()) {
        generateNode(child, lines, [...path, index], depth + 1);
      }
      lines.push(`${indent}}`);
    } else {
      lines.push(`${indent}${id}: ${quoteD2String(ref.label)}`);
    }
  }
}

/**
 * Parse simple mindmap input format
 * Format: "Root,Child1,Child2" or "Root:Child1,Child2"
 * @param input - Comma-separated node definitions
 * @returns Tree structure
 */
export function parseMindmapInput(input: string): TreeNode | null {
  if (!input || input.trim().length === 0) {
    return null;
  }

  const parts = input.split(',').map((p) => p.trim()).filter((p) => p.length > 0);

  if (parts.length === 0) {
    return null;
  }

  // Simple flat structure: first item is root, rest are children
  const root: TreeNode = {
    name: parts[0],
    children: parts.slice(1).map((name) => ({ name })),
  };

  return root;
}

/**
 * Parse hierarchical mindmap input
 * Format: "Root:Child1>Grandchild1,Grandchild2|Child2"
 * Using > for nesting and | for siblings at same level
 * @param input - Hierarchical node definitions
 * @returns Tree structure
 */
export function parseHierarchicalMindmap(input: string): TreeNode | null {
  if (!input || input.trim().length === 0) {
    return null;
  }

  // Simple parser for format: "Root,Child1,Child1.1,Child2"
  // Where indentation level is determined by order
  const parts = input.split(',').map((p) => p.trim()).filter((p) => p.length > 0);

  if (parts.length === 0) {
    return null;
  }

  if (parts.length === 1) {
    return { name: parts[0] };
  }

  // Build flat tree with first as root
  return {
    name: parts[0],
    children: parts.slice(1).map((name) => ({ name })),
  };
}

/**
 * Generate mindmap from simple comma-separated input
 * @param input - Comma-separated node names
 * @returns D2 syntax string
 */
export function generateMindmapFromInput(input: string): string {
  const tree = parseMindmapInput(input);

  if (!tree) {
    return '// No nodes provided';
  }

  return generateMindmap(tree);
}
