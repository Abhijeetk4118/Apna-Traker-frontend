import type { Brand } from '../types';

interface Props {
  brand: Brand;
  onOpen: () => void;
  onPrefetch?: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function BrandCard({
  brand,
  onOpen,
  onPrefetch,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div
      className="group/card flex flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1 hover:border-emerald-200/60 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.25)]"
      onMouseEnter={onPrefetch}
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative flex min-h-[120px] flex-1 cursor-pointer flex-col items-center justify-center gap-2 bg-gradient-to-b from-white to-gray-50/90 p-6 text-center transition hover:to-emerald-50/40 focus-visible:outline focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        <span className="absolute right-3 top-3 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 opacity-0 transition group-hover/card:opacity-100">
          Open →
        </span>
        <h2 className="text-[17px] font-semibold leading-snug tracking-tight text-gray-800 transition group-hover/card:text-emerald-900">
          {brand.name}
        </h2>
      </button>

      <div
        className="flex divide-x divide-gray-100 border-t border-gray-100 bg-white/95"
        role="group"
        aria-label="Brand actions"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
          className="flex flex-1 items-center justify-center gap-1.5 py-3 text-[13px] font-semibold text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-800"
          title="Edit name"
        >
          <svg
            width={15}
            height={15}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="flex flex-1 items-center justify-center gap-1.5 py-3 text-[13px] font-semibold text-rose-600 transition hover:bg-rose-50"
          title="Delete brand"
        >
          <svg
            width={15}
            height={15}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  );
}
