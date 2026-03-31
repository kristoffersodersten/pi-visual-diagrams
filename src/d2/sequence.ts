/**
 * D2 Sequence Diagram Generator
 * Generates D2 syntax for sequence diagrams
 */

import { normalizeWhitespace, quoteD2String, splitOnFirst, toD2Identifier } from './shared.js';

export interface SequenceMessage {
  from: string;
  to: string;
  message: string;
  response?: boolean;
}

/**
 * Generate D2 sequence diagram syntax from messages
 * @param messages - Array of sequence messages
 * @returns D2 syntax string
 */
export function generateSequence(messages: SequenceMessage[]): string {
  const validMessages = messages
    .map((message) => ({
      ...message,
      from: normalizeWhitespace(message.from),
      to: normalizeWhitespace(message.to),
      message: normalizeWhitespace(message.message),
    }))
    .filter((message) => message.from && message.to && message.message);

  if (validMessages.length === 0) {
    return '// No messages provided';
  }

  const participants = Array.from(
    new Set(validMessages.flatMap((message) => [message.from, message.to]))
  ).map((participant, index) => toD2Identifier(participant, 'actor', index));
  const participantsByLabel = new Map(participants.map((participant) => [participant.label, participant]));
  const lines: string[] = [];

  for (const participant of participants) {
    lines.push(`${participant.id}: ${quoteD2String(participant.label)}`);
  }

  lines.push('');

  for (const msg of validMessages) {
    const from = participantsByLabel.get(msg.from);
    const to = participantsByLabel.get(msg.to);

    if (!from || !to) {
      continue;
    }

    const arrow = msg.response ? '-->' : '->';
    lines.push(`${from.id} ${arrow} ${to.id}: ${quoteD2String(msg.message)}`);
  }

  return lines.join('\n');
}

/**
 * Parse simple sequence format: "From:To:Message" or "From->To:Message"
 * @param input - Comma-separated sequence definitions
 * @returns Array of sequence messages
 */
export function parseSequenceInput(input: string): SequenceMessage[] {
  if (!input || input.trim().length === 0) {
    return [];
  }

  const items = input
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  return items.map((trimmed, index) => {
    const nextItem = items[index + 1];

    if (trimmed.includes('-->')) {
      const [participants, message] = splitOnFirst(trimmed, ':');
      const [from, to] = participants.split('-->').map((part) => normalizeWhitespace(part));
      return {
        from: from || 'Actor 1',
        to: to || 'Actor 2',
        message: normalizeWhitespace(message || 'Message'),
        response: true,
      };
    }

    if (trimmed.includes('->')) {
      const [participants, message] = splitOnFirst(trimmed, ':');
      const [from, to] = participants.split('->').map((part) => normalizeWhitespace(part));
      return {
        from: from || 'Actor 1',
        to: to || 'Actor 2',
        message: normalizeWhitespace(message || 'Message'),
      };
    }

    const parts = trimmed.split(':').map((part) => normalizeWhitespace(part));
    if (parts.length >= 3) {
      return {
        from: parts[0],
        to: parts[1],
        message: normalizeWhitespace(parts.slice(2).join(':')),
      };
    }

    if (parts.length === 2) {
      const nextActor = nextItem ? normalizeWhitespace(splitOnFirst(nextItem, ':')[0]) : parts[0];
      return {
        from: parts[0] || 'Actor 1',
        to: nextActor || parts[0] || 'Actor 1',
        message: parts[1] || 'Message',
      };
    }

    return {
      from: 'Actor',
      to: 'Actor',
      message: trimmed,
    };
  });
}

/**
 * Generate sequence diagram from simple comma-separated input
 * Format: "Client:Request,Server:Query,Database:Response"
 * @param input - Comma-separated "Actor:Message" pairs
 * @returns D2 syntax string
 */
export function generateSequenceFromInput(input: string): string {
  const messages = parseSequenceInput(input);

  if (messages.length === 0) {
    return '// No messages provided';
  }

  return generateSequence(messages);
}
