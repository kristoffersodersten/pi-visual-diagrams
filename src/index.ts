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

interface PiContext {
  ui: {
    notify: (message: string, type?: string) => void;
  };
}

interface PiAPI {
  registerCommand: (
    name: string,
    config: {
      description: string;
      handler: (args: string, ctx: PiContext) => Promise<void>;
    }
  ) => void;
  on: (event: string, handler: (...args: unknown[]) => void) => void;
}

export default function (pi: PiAPI) {
  console.log('📊 Visual Diagrams (D2) extension loaded');

  // Register: Flowchart
  pi.registerCommand('flowchart', {
    description: 'Create D2 flowchart from comma-separated steps',
    handler: async (args: string, ctx: PiContext) => {
      const steps = args.split(',').map((s) => s.trim());
      const d2Code = generateFlowchart(steps);
      const output = wrapInCodeBlock(d2Code, 'd2');
      ctx.ui.notify(output, 'info');
    },
  });

  // Register: Sequence Diagram
  pi.registerCommand('sequence', {
    description: 'Create D2 sequence diagram (format: "Actor:Message,Actor2:Message2")',
    handler: async (args: string, ctx: PiContext) => {
      const d2Code = generateSequenceFromInput(args);
      const output = wrapInCodeBlock(d2Code, 'd2');
      ctx.ui.notify(output, 'info');
    },
  });

  // Register: Class Diagram
  pi.registerCommand('class', {
    description: 'Create D2 class diagram (format: "Class:field1,type1|Class2:field1,field2")',
    handler: async (args: string, ctx: PiContext) => {
      const d2Code = generateClassFromInput(args);
      const output = wrapInCodeBlock(d2Code, 'd2');
      ctx.ui.notify(output, 'info');
    },
  });

  // Register: Mindmap
  pi.registerCommand('mindmap', {
    description: 'Create D2 mindmap (format: "Root,Child1,Child2,Child3")',
    handler: async (args: string, ctx: PiContext) => {
      const d2Code = generateMindmapFromInput(args);
      const output = wrapInCodeBlock(d2Code, 'd2');
      ctx.ui.notify(output, 'info');
    },
  });

  // Event: Show help on load
  pi.on('session_start', (..._args: unknown[]) => {
    console.log(
      '📊 Visual Diagrams (D2) ready! Try: /flowchart, /sequence, /class, /mindmap'
    );
  });
}

/**
 * Wrap content in markdown code block
 * @param content - The content to wrap
 * @param language - The language identifier
 * @returns Formatted string with code block
 */
function wrapInCodeBlock(content: string, language: string): string {
  return `\`\`\`${language}\n${content}\n\`\`\``;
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
