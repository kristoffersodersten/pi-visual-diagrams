import { describe, expect, it } from 'vitest';

import { generateClassFromInput } from '../src/d2/class.js';
import { generateFlowchart } from '../src/d2/flowchart.js';
import { generateMindmapFromInput } from '../src/d2/mindmap.js';
import { generateSequenceFromInput, parseSequenceInput } from '../src/d2/sequence.js';

describe('generateFlowchart', () => {
  it('creates stable ids for labels with spaces', () => {
    const diagram = generateFlowchart(['Start Here', 'Validate Request', 'Done']);

    expect(diagram).toContain('start_here: "Start Here"');
    expect(diagram).toContain('validate_request: "Validate Request"');
    expect(diagram).toContain('start_here -> validate_request -> done');
  });
});

describe('parseSequenceInput', () => {
  it('infers the next actor for compact actor:message syntax', () => {
    expect(
      parseSequenceInput('Client:Request,Server:Query,Database:Response,Server:Return,Client:Display')
    ).toEqual([
      { from: 'Client', to: 'Server', message: 'Request' },
      { from: 'Server', to: 'Database', message: 'Query' },
      { from: 'Database', to: 'Server', message: 'Response' },
      { from: 'Server', to: 'Client', message: 'Return' },
      { from: 'Client', to: 'Client', message: 'Display' },
    ]);
  });

  it('supports explicit response arrows', () => {
    expect(parseSequenceInput('Client->Server:Request,Server-->Client:Ack')).toEqual([
      { from: 'Client', to: 'Server', message: 'Request' },
      { from: 'Server', to: 'Client', message: 'Ack', response: true },
    ]);
  });
});

describe('generateSequenceFromInput', () => {
  it('quotes message labels in generated D2 output', () => {
    const diagram = generateSequenceFromInput('Client->API:Create order');

    expect(diagram).toContain('client: "Client"');
    expect(diagram).toContain('api: "API"');
    expect(diagram).toContain('client -> api: "Create order"');
  });
});

describe('generateClassFromInput', () => {
  it('preserves field types separated by colons', () => {
    const diagram = generateClassFromInput('User:name:string,email:string');

    expect(diagram).toContain('user.shape: class');
    expect(diagram).toContain('+name: string');
    expect(diagram).toContain('+email: string');
  });
});

describe('generateMindmapFromInput', () => {
  it('creates unique ids while keeping visible labels readable', () => {
    const diagram = generateMindmapFromInput('Project,Planning,Planning');

    expect(diagram).toContain('project: "Project"');
    expect(diagram).toContain('1_planning: "Planning"');
    expect(diagram).toContain('2_planning: "Planning"');
  });
});
