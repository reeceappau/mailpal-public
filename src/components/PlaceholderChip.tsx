'use client';

import { useState } from 'react';
import { Placeholder, getPlaceholderColor } from '@/lib/placeholders';
import { Edit2, X, Check } from 'lucide-react';

interface PlaceholderChipProps {
  placeholder: Placeholder;
  onUpdate: (id: string, newValue: string) => void;
}

export default function PlaceholderChip({ placeholder, onUpdate }: PlaceholderChipProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(placeholder.value);

  const colorClasses = getPlaceholderColor(placeholder.type);

  const handleSave = () => {
    if (editValue.trim()) {
      onUpdate(placeholder.id, editValue.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditValue(placeholder.value);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <span className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-sm font-medium bg-white border-gray-300">
        <span className="text-xs font-semibold text-gray-500">{placeholder.type}:</span>
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="border-b border-gray-400 bg-transparent px-1 text-sm outline-none w-24"
          autoFocus
        />
        <button
          onClick={handleSave}
          className="ml-1 rounded p-0.5 hover:bg-green-100 text-green-600"
          title="Save"
        >
          <Check className="h-3 w-3" />
        </button>
        <button
          onClick={handleCancel}
          className="rounded p-0.5 hover:bg-red-100 text-red-600"
          title="Cancel"
        >
          <X className="h-3 w-3" />
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-sm font-medium transition-all hover:shadow-sm ${colorClasses}`}
      title={`Click to edit ${placeholder.type.toLowerCase()}`}
    >
      <span className="text-xs font-semibold opacity-75">{placeholder.type}:</span>
      <span>{placeholder.value}</span>
      <Edit2 className="h-3 w-3 opacity-50" />
    </button>
  );
}
