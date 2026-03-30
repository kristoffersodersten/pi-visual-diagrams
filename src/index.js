/**
 * Pi Visual Diagrams Extension
 * Generate ASCII and Markdown diagrams directly in pi
 * 
 * Tools:
 * - @visual_flowchart: Create flowcharts
 * - @visual_comparison: Before/After comparisons  
 * - @visual_bars: Bar charts
 * - @visual_tree: Tree structures
 * - @visual_table: ASCII tables
 */

export default function (pi) {
  console.log('📊 Visual Diagrams extension loaded');
  
  // Register: Flowchart
  pi.registerCommand('flowchart', {
    description: 'Create ASCII flowchart',
    handler: async (args, ctx) => {
      const steps = args.split(',').map(s => s.trim());
      const diagram = generateFlowchart(steps);
      ctx.ui.notify(diagram, 'info');
    }
  });
  
  // Register: Comparison
  pi.registerCommand('compare', {
    description: 'Create before/after comparison',
    handler: async (args, ctx) => {
      const [before, after] = args.split('|').map(s => s.trim());
      const diagram = generateComparison(before, after);
      ctx.ui.notify(diagram, 'info');
    }
  });
  
  // Register: Bar Chart
  pi.registerCommand('barchart', {
    description: 'Create ASCII bar chart (label:value pairs)',
    handler: async (args, ctx) => {
      const pairs = args.split(',').map(p => p.trim().split(':'));
      const diagram = generateBarChart(pairs);
      ctx.ui.notify(diagram, 'info');
    }
  });
  
  // Event: Show help on load
  pi.on('session_start', async (_event, ctx) => {
    console.log('Visual Diagrams ready! Try: /flowchart, /compare, /barchart');
  });
}

// ASCII Flowchart Generator
function generateFlowchart(steps) {
  if (steps.length === 0) return 'No steps provided';
  
  const width = steps.reduce((max, step) => Math.max(max, step.length), 0) + 4;
  const lines = [];
  
  steps.forEach((step, i) => {
    const box = '┌' + '─'.repeat(width) + '┐';
    const content = '│ ' + step.padEnd(width - 2) + '│';
    const bottom = '└' + '─'.repeat(width) + '┘';
    
    lines.push(box, content, bottom);
    
    if (i < steps.length - 1) {
      const arrow = '│' + ' '.repeat(Math.floor((width - 1) / 2)) + '▼' + ' '.repeat(Math.ceil((width - 1) / 2) - 1) + '│';
      lines.push(arrow);
    }
  });
  
  return '```\n' + lines.join('\n') + '\n```';
}

// Comparison Generator
function generateComparison(before, after) {
  return `
\`\`\`
╔═════════════════════════╦═════════════════════════╗
║         BEFORE          ║          AFTER          ║
╠═════════════════════════╬═════════════════════════╣
║ ${before.padEnd(23)} ║ ${after.padEnd(23)} ║
╚═════════════════════════╩═════════════════════════╝
\`\`\`
`;
}

// Bar Chart Generator  
function generateBarChart(data) {
  const maxValue = Math.max(...data.map(d => parseFloat(d[1]) || 0));
  const maxLabel = Math.max(...data.map(d => d[0].length));
  const lines = ['```'];
  
  data.forEach(([label, value]) => {
    const val = parseFloat(value) || 0;
    const barLength = Math.round((val / maxValue) * 30);
    const bar = '█'.repeat(barLength);
    const text = label.padEnd(maxLabel) + ' │' + bar + ' ' + val;
    lines.push(text);
  });
  
  lines.push('```');
  return lines.join('\n');
}

// Tree Generator
function generateTree(items, indent = 0) {
  const lines = [];
  items.forEach((item, i) => {
    const isLast = i === items.length - 1;
    const prefix = indent === 0 ? '' : (isLast ? '└── ' : '├── ');
    lines.push('  '.repeat(indent) + prefix + item.name);
    if (item.children) {
      lines.push(...generateTree(item.children, indent + 1));
    }
  });
  return lines.join('\n');
}

// Table Generator
function generateTable(headers, rows) {
  const colWidths = headers.map((h, i) => 
    Math.max(h.length, ...rows.map(r => (r[i] || '').length))
  );
  
  const border = '┌' + colWidths.map(w => '─'.repeat(w + 2)).join('┬') + '┐';
  const header = '│' + headers.map((h, i) => ' ' + h.padEnd(colWidths[i]) + ' ').join('│') + '│';
  const sep = '├' + colWidths.map(w => '─'.repeat(w + 2)).join('┼') + '┤';
  const data = rows.map(row => '│' + row.map((cell, i) => ' ' + (cell || '').padEnd(colWidths[i]) + ' ').join('│') + '│');
  const bottom = '└' + colWidths.map(w => '─'.repeat(w + 2)).join('┴') + '┘';
  
  return [border, header, sep, ...data, bottom].join('\n');
}
