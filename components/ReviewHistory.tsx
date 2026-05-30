"use client";

import type { SavedReview } from "@/types/review";

interface Props {
  history: SavedReview[];
  onLoad: (review: SavedReview) => void;
  onDelete: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function ReviewHistory({
  history,
  onLoad,
  onDelete,
  isOpen,
  onClose,
}: Props) {
  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-lg border border-gray-700 bg-gray-900 shadow-xl">
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
        <h3 className="text-sm font-semibold">Review History</h3>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-white"
        >
          ✕
        </button>
      </div>
      <div className="max-h-80 overflow-y-auto">
        {history.length === 0 ? (
          <p className="p-4 text-sm text-gray-500">No saved reviews yet.</p>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="border-b border-gray-800 px-4 py-3 last:border-b-0"
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-medium uppercase text-blue-400">
                  {item.language}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(item.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="mb-2 truncate text-sm text-gray-300">
                {item.code.split("\n")[0]}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onLoad(item);
                    onClose();
                  }}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Load
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
