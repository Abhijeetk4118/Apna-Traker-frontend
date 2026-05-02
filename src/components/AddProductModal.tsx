import { useState } from 'react';

type FormState = {
  name: string;
  mrp: number;
  quantityPerBag: number;
  buyRate: number;
  wholesaleRate: number;
  counterSaleRate: number;
};

const FIELD_LABELS: Record<keyof FormState, string> = {
  name: 'Product name',
  mrp: 'MRP (₹)',
  quantityPerBag: 'Qty per bag',
  buyRate: 'Buy rate (₹)',
  wholesaleRate: 'Wholesale (₹)',
  counterSaleRate: 'Counter sale (₹)',
};

interface Props {
  onClose: () => void;
  onAdd: (data: FormState) => Promise<void>;
}

export default function AddProductModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState<FormState>({
    name: '',
    mrp: 0,
    quantityPerBag: 0,
    buyRate: 0,
    wholesaleRate: 0,
    counterSaleRate: 0,
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    const trimmed = form.name.trim();
    if (!trimmed) {
      setError('Please enter a product name.');
      return;
    }
    setSubmitting(true);
    try {
      await onAdd({ ...form, name: trimmed });
      onClose();
    } catch (e: unknown) {
      const msg =
        typeof e === 'object' &&
        e !== null &&
        'response' in e &&
        typeof (e as { response?: { data?: { message?: string } } }).response
          ?.data?.message === 'string'
          ? (e as { response: { data: { message: string } } }).response.data
              .message
          : 'Could not add product. Check the console or try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-product-title"
    >
      <div className="my-auto w-full max-w-md max-h-[min(90vh,680px)] overflow-y-auto rounded-3xl border border-gray-100 bg-white p-6 shadow-2xl shadow-gray-900/15 ring-1 ring-black/5 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              id="add-product-title"
              className="text-xl font-bold tracking-tight text-gray-900"
            >
              Add product
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Rates and margins update on the list after you save.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close"
          >
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {error ? (
          <p
            className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <div className="space-y-4">
          {(Object.keys(form) as (keyof FormState)[]).map((key) => (
            <div key={key}>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                {FIELD_LABELS[key]}
              </label>
              <input
                placeholder={FIELD_LABELS[key]}
                type={key === 'name' ? 'text' : 'number'}
                className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-400/25"
                onChange={(e) =>
                  setForm({
                    ...form,
                    [key]:
                      key === 'name'
                        ? e.target.value
                        : Number(e.target.value),
                  })
                }
              />
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => void handleSubmit()}
            className="rounded-full bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 transition hover:from-black hover:to-gray-900 disabled:opacity-50"
          >
            {submitting ? 'Adding…' : 'Add product'}
          </button>
        </div>
      </div>
    </div>
  );
}
