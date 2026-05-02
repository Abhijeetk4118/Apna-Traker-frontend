import { useState } from 'react';

interface Props {
  onClose: () => void;
  onAdd: (name: string) => void;
}

export default function AddBrandModal({ onClose, onAdd }: Props) {
  const [name, setName] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white p-6 rounded-xl w-80">
        <h2 className="text-lg font-bold mb-4">Add Brand</h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Brand name"
          className="w-full border p-2 rounded mb-4"
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 bg-gray-300 rounded"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => {
              const t = name.trim();
              if (!t) return;
              onAdd(t);
              onClose();
            }}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}