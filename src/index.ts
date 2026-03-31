/**
 * Pi Visual Diagrams Extension - D2 Edition
 * Generate D2 diagrams directly in pi conversations
 *
 * Tools:
 * - @visual_flowchart: Create D2 flowcharts
 * - @visual_sequence: Create sequence diagrams
 * - @visual_class: Create class diagrams
 * - @visual_mindmap: Create mind maps/tree structures
 */

import type { ExtensionAPI, ExtensionCommandContext } from '@mariozechner/pi-coding-agent';
import {
  generateFlowchart,
  generateFlowchartWithShapes,
} from './d2/flowchart.js';
import {
  generateSequence,
  generateSequenceFromInput,
} from './d2/sequence.js';
import {
  generateClass,
  generateClassFromInput,
} from './d2/class.js';
import {
  generateMindmap,
  generateMindmapFromInput,
} from './d2/mindmap.js';

export default function visualDiagrams(pi: ExtensionAPI) {
  console.info('[pi-visual-diagrams] extension loaded');

  pi.registerCommand('flowchart', {
    description: 'Create D2 flowchart from comma-separated steps',
    handler: (args, ctx) =>
      Promise.resolve(
        handleDiagramCommand(args, ctx, () => {
          const steps = args.split(',').map((step) => step.trim());
          return generateFlowchart(steps);
        })
      ),
  });

  pi.registerCommand('sequence', {
    description: 'Create D2 sequence diagram (format: "Actor:Message,Actor2:Message2")',
    handler: (args, ctx) =>
      Promise.resolve(handleDiagramCommand(args, ctx, () => generateSequenceFromInput(args))),
  });

  pi.registerCommand('class', {
    description: 'Create D2 class diagram (format: "Class:field:type|Class2:field:type")',
    handler: (args, ctx) =>
      Promise.resolve(handleDiagramCommand(args, ctx, () => generateClassFromInput(args))),
  });

  pi.registerCommand('mindmap', {
    description: 'Create D2 mindmap (format: "Root,Child1,Child2,Child3")',
    handler: (args, ctx) =>
      Promise.resolve(handleDiagramCommand(args, ctx, () => generateMindmapFromInput(args))),
  });

  pi.on('session_start', (_event, ctx) => {
    ctx.ui.notify(
      'Visual Diagrams ready. Try /flowchart, /sequence, /class, or /mindmap.',
      'info'
    );
  });
}

function wrapInCodeBlock(content: string, language: string): string {
  return `\`\`\`${language}\n${content}\n\`\`\``;
}

function handleDiagramCommand(
  args: string,
  ctx: ExtensionCommandContext,
  render: () => string
): void {
  if (!args.trim()) {
    ctx.ui.notify('Usage: provide diagram input after the command.', 'warning');
    return;
  }

  try {
    const output = wrapInCodeBlock(render(), 'd2');
    ctx.ui.notify(output, 'info');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[pi-visual-diagrams] failed to generate diagram', error);
    ctx.ui.notify(`Failed to generate diagram: ${message}`, 'error');
  }
}

// Re-export generators for advanced usage
export {
  generateFlowchart,
  generateFlowchartWithShapes,
  generateSequence,
  generateSequenceFromInput,
  generateClass,
  generateClassFromInput,
  generateMindmap,
  generateMindmapFromInput,
};
