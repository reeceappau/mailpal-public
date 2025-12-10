// Placeholder types and utilities

export type PlaceholderType = 'DATE' | 'TIME' | 'NAME' | 'LOCATION' | 'CUSTOM';

export interface Placeholder {
  type: PlaceholderType;
  value: string;
  id: string;
}

export interface ParsedText {
  type: 'text' | 'placeholder';
  content: string;
  placeholder?: Placeholder;
}

// Regular expression to match placeholders: [TYPE:value]
const PLACEHOLDER_REGEX = /\[([A-Z]+):([^\]]+)\]/g;

// Parse text and extract placeholders
export function parseTextWithPlaceholders(text: string): ParsedText[] {
  const result: ParsedText[] = [];
  let lastIndex = 0;
  let match;

  const regex = new RegExp(PLACEHOLDER_REGEX);

  while ((match = regex.exec(text)) !== null) {
    // Add text before the placeholder
    if (match.index > lastIndex) {
      result.push({
        type: 'text',
        content: text.slice(lastIndex, match.index),
      });
    }

    // Add the placeholder
    const type = match[1] as PlaceholderType;
    const value = match[2];
    const id = `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    result.push({
      type: 'placeholder',
      content: match[0],
      placeholder: {
        type,
        value,
        id,
      },
    });

    lastIndex = regex.lastIndex;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    result.push({
      type: 'text',
      content: text.slice(lastIndex),
    });
  }

  return result;
}

// Resolve placeholders to actual values
export function resolvePlaceholder(placeholder: Placeholder): string {
  const { type, value } = placeholder;

  switch (type) {
    case 'DATE':
      return resolveDatePlaceholder(value);
    case 'TIME':
      return value; // Time values are typically already formatted
    case 'NAME':
    case 'LOCATION':
    case 'CUSTOM':
      return value; // Return as-is for these types
    default:
      return value;
  }
}

// Resolve date placeholders like "tomorrow", "next Monday", etc.
function resolveDatePlaceholder(value: string): string {
  const lowerValue = value.toLowerCase().trim();
  const today = new Date();

  if (lowerValue === 'tomorrow') {
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatDate(tomorrow);
  } else if (lowerValue === 'today') {
    return formatDate(today);
  } else if (lowerValue.startsWith('next ')) {
    // Handle "next Monday", "next week", etc.
    const dayName = lowerValue.replace('next ', '');
    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayIndex = daysOfWeek.indexOf(dayName);

    if (dayIndex !== -1) {
      const nextDay = new Date(today);
      const currentDay = today.getDay();
      const daysUntilNext = (dayIndex - currentDay + 7) % 7 || 7;
      nextDay.setDate(nextDay.getDate() + daysUntilNext);
      return formatDate(nextDay);
    }
  }

  // If we can't parse it, return the original value
  return value;
}

// Format a date as a readable string
function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

// Get placeholder color based on type
export function getPlaceholderColor(type: PlaceholderType): string {
  switch (type) {
    case 'DATE':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'TIME':
      return 'bg-purple-100 text-purple-800 border-purple-300';
    case 'NAME':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'LOCATION':
      return 'bg-orange-100 text-orange-800 border-orange-300';
    case 'CUSTOM':
      return 'bg-gray-100 text-gray-800 border-gray-300';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
}

// Convert parsed text back to string with resolved placeholders
export function resolveTextWithPlaceholders(parsedText: ParsedText[]): string {
  return parsedText
    .map((part) => {
      if (part.type === 'text') {
        return part.content;
      } else if (part.placeholder) {
        return resolvePlaceholder(part.placeholder);
      }
      return '';
    })
    .join('');
}
