import { useState } from 'react';

interface Props {
  initialName: string;
  onClose: () => void;
  onSave: (name: string) => void;
}

export default function EditBrandModal({
  initialName,
  onClose,
  onSave,
}: Props) {
  const [name, setName] = useState(initialName);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white p-6 rounded-xl w-full max-w-sm shadow-xl">
        <h2 className="text-lg font-bold mb-4">Edit brand name</h2>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Brand name"
          className="w-full border p-2 rounded mb-4"
          autoFocus
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => {
              const trimmed = name.trim();
              if (!trimmed) return;
              onSave(trimmed);
              onClose();
            }}
            className="px-3 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
