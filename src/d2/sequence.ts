/**
 * D2 Sequence Diagram Generator
 * Generates D2 syntax for sequence diagrams
 */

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
  if (!messages || messages.length === 0) {
    return '// No messages provided';
  }

  return messages
    .map((msg) => {
      const arrow = msg.response ? '-->' : '->';
      return `${msg.from.trim()} ${arrow} ${msg.to.trim()}: ${msg.message.trim()}`;
    })
    .join('\n');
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

  return input.split(',').map((item) => {
    const trimmed = item.trim();

    // Try format: "From->To:Message"
    if (trimmed.includes('->')) {
      const [participants, message] = trimmed.split(':');
      const [from, to] = participants.split('->');
      return {
        from: from?.trim() || 'Actor1',
        to: to?.trim() || 'Actor2',
        message: message?.trim() || 'Message',
      };
    }

    // Try format: "From:To:Message"
    const parts = trimmed.split(':');
    if (parts.length >= 3) {
      return {
        from: parts[0].trim(),
        to: parts[1].trim(),
        message: parts.slice(2).join(':').trim(),
      };
    }

    // Try format: "From:Message" (assumes sequential actors)
    if (parts.length === 2) {
      return {
        from: 'Actor1',
        to: 'Actor2',
        message: parts[1].trim(),
      };
    }

    // Default: single actor self-message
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

  // Extract unique actors in order
  const actors: string[] = [];
  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    if (!actors.includes(msg.from)) {
      actors.push(msg.from);
    }
    if (!actors.includes(msg.to) && msg.to !== msg.from) {
      actors.push(msg.to);
    }
  }

  // Build D2 with proper actor ordering
  const lines: string[] = [];

  // Add actors (D2 auto-creates them from messages, but this ensures ordering)
  lines.push(...actors.map((actor) => `${actor}:`));
  lines.push('');

  // Add messages
  lines.push(generateSequence(messages));

  return lines.join('\n');
}
