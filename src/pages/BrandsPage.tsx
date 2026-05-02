import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getBrands,
  createBrand,
  updateBrand,
  deleteBrand,
} from '../api/brand.api';
import {
  getProductsByBrand,
  normalizeProductListResponse,
} from '../api/product.api';
import { useNavigate } from 'react-router-dom';
import BrandCard from '../components/BrandCard';
import AddBrandModal from '../components/AddBrandModal';
import EditBrandModal from '../components/EditBrandModal';
import { useState } from 'react';
import type { Brand } from '../types';

function BrandSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md">
      <div className="h-28 bg-gradient-to-br from-gray-100 to-gray-50" />
      <div className="flex divide-x divide-gray-100 border-t border-gray-100">
        <div className="h-11 flex-1 bg-gray-50/80" />
        <div className="h-11 flex-1 bg-gray-50/80" />
      </div>
    </div>
  );
}

export default function BrandsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [addOpen, setAddOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: getBrands,
  });

  const createMutation = useMutation({
    mutationFn: createBrand,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) =>
      updateBrand(id, name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBrand,
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
      queryClient.removeQueries({ queryKey: ['products', deletedId] });
    },
  });

  const confirmDeleteBrand = (brand: Brand) => {
    const ok = window.confirm(
      `Delete brand “${brand.name}”? This usually removes its products on the server. This cannot be undone.`
    );
    if (!ok) return;
    deleteMutation.mutate(brand.id);
  };

  return (
    <div className="relative mx-auto max-w-[1400px] px-4 pb-16 pt-8 sm:px-8">
      {/* Decorative wash */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_90%_70%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]"
        aria-hidden
      />

      <div className="mb-10 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-xl shadow-lg shadow-emerald-600/25">
            ✨
          </div>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-emerald-700/90">
              Workspace
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 transition hover:from-black hover:to-gray-900 hover:shadow-xl active:scale-[0.98] sm:self-auto"
        >
          <span className="text-lg leading-none transition group-hover:rotate-90">
            +
          </span>
          Add brand
        </button>
      </div>

      {isLoading && (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <BrandSkeleton key={i} />
          ))}
        </div>
      )}

      {!isLoading && data?.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white/80 px-8 py-20 text-center shadow-sm backdrop-blur-sm">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 text-3xl shadow-inner">
            🏷️
          </div>
          <p className="text-lg font-semibold text-gray-900">
            No brands yet
          </p>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            Create your first brand to start tracking products and margins.
          </p>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="mt-6 rounded-full bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-black"
          >
            Add your first brand
          </button>
        </div>
      )}

      {!isLoading && data && data.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {data.map((brand) => (
            <BrandCard
              key={brand.id}
              brand={brand}
              onPrefetch={() =>
                queryClient.prefetchQuery({
                  queryKey: ['products', brand.id],
                  queryFn: async () =>
                    normalizeProductListResponse(
                      (await getProductsByBrand(brand.id)).data
                    ),
                })
              }
              onOpen={() =>
                navigate(`/brand/${brand.id}`, {
                  state: { brandName: brand.name },
                })
              }
              onEdit={() => setEditingBrand(brand)}
              onDelete={() => confirmDeleteBrand(brand)}
            />
          ))}
        </div>
      ) : null}

      {addOpen && (
        <AddBrandModal
          onClose={() => setAddOpen(false)}
          onAdd={(name) => createMutation.mutate(name)}
        />
      )}

      {editingBrand && (
        <EditBrandModal
          initialName={editingBrand.name}
          onClose={() => setEditingBrand(null)}
          onSave={(name) =>
            updateMutation.mutate({ id: editingBrand.id, name })
          }
        />
      )}
    </div>
  );
}
