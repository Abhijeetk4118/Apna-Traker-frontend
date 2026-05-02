import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getProductsByBrand,
  updateProduct,
  createProduct,
  deleteProduct,
  normalizeProductListResponse,
  extractCreatedProduct,
} from '../api/product.api';
import { useState } from 'react';
import AddProductModal from '../components/AddProductModal';

type LocationState = { brandName?: string };

const inputClass =
  'w-full rounded-xl border border-gray-200/90 bg-gray-50/80 px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-400/25';

const inputNumberClass = `${inputClass} text-center tabular-nums`;

export default function ItemsPage() {
  const { id } = useParams();
  const brandId = Number(id);

  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const navBrandName = (location.state as LocationState | null)?.brandName;

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [, setEditingId] = useState<number | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['products', brandId],
    queryFn: async () =>
      normalizeProductListResponse((await getProductsByBrand(brandId)).data),
    staleTime: 60_000,
    enabled: Number.isFinite(brandId) && brandId > 0,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: any) => updateProduct(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['products', brandId] }),
  });

  const createMutation = useMutation({
    mutationFn: async (payload: any) => {
      const res = await createProduct({ ...payload, brandId });
      return res.data;
    },
    onSuccess: async (responseBody, variables) => {
      let created = extractCreatedProduct(responseBody);
      if (created && variables && typeof variables === 'object') {
        created = {
          ...(variables as Record<string, unknown>),
          ...created,
        };
      }
      if (created?.id != null) {
        queryClient.setQueryData(['products', brandId], (old: unknown) => {
          const list = Array.isArray(old) ? [...old] : [];
          const cid = created!.id;
          if (list.some((p: any) => String(p?.id) === String(cid))) return list;
          return [...list, created];
        });
      }
      await queryClient.invalidateQueries({ queryKey: ['products', brandId] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['products', brandId] }),
  });

  const handleChange = (id: number, field: string, value: any) => {
    updateMutation.mutate({ id, data: { [field]: value } });
    setEditingId(null);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    id: number,
    field: string
  ) => {
    if (e.key === 'Enter') {
      const value = (e.target as HTMLInputElement).value;
      handleChange(id, field, Number(value) || value);
      (e.target as HTMLInputElement).blur();
    }
  };

  const calculateMargins = (item: any) => {
    const { mrp, quantityPerBag, buyRate, wholesaleRate, counterSaleRate } =
      item;

    if (!mrp || !quantityPerBag) {
      return { buy: '0.00', wholesale: '0.00', counter: '0.00' };
    }

    const perBuy = buyRate / quantityPerBag;
    const perWholesale = wholesaleRate / quantityPerBag;
    const perCounter = counterSaleRate / quantityPerBag;

    return {
      buy: (((mrp - perBuy) / mrp) * 100).toFixed(2),
      wholesale: (((mrp - perWholesale) / mrp) * 100).toFixed(2),
      counter: (((mrp - perCounter) / mrp) * 100).toFixed(2),
    };
  };

  const getPerPiece = (rate: number, qty: number) => {
    if (!rate || !qty) return '0.00';
    return (rate / qty).toFixed(2);
  };

  const getColor = (value: number) => {
    if (value > 15) return 'text-emerald-600';
    if (value > 8) return 'text-cyan-600';
    return 'text-rose-600';
  };

  const filtered = data
    ?.filter((item: any) =>
      String(item?.name ?? '')
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    ?.slice()
    ?.sort((a: any, b: any) =>
      String(a?.name ?? '').localeCompare(String(b?.name ?? ''), undefined, {
        sensitivity: 'base',
      })
    );

  const brandTitle = data?.[0]?.brand?.name ?? navBrandName ?? 'Brand';

  const emptyFromSearch =
    !isLoading &&
    data &&
    data.length > 0 &&
    filtered &&
    filtered.length === 0;
  const emptyNoData = !isLoading && (!data || data.length === 0);

  const cardSurface =
    'overflow-hidden rounded-3xl border border-gray-100/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.05)] ring-1 ring-black/[0.03] transition hover:border-emerald-200/50 hover:shadow-[0_12px_40px_-12px_rgba(16,185,129,0.18)]';

  return (
    <div className="relative min-h-screen bg-[#fafafa] pb-4 max-md:overflow-x-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(16,185,129,0.1),transparent)]"
        aria-hidden
      />

      <div className="mx-auto min-w-0 max-w-[1400px] px-4 pt-6 sm:px-8 sm:pt-8">
        {/*
          Below md: table uses horizontal scroll — keep this toolbar stuck under AppLayout (72px)
          so only the product strip scrolls sideways. md+: normal flow, no hz scroll on table.
        */}
        <div className="mb-12 max-md:sticky max-md:top-[72px] max-md:z-[35] max-md:-mx-4 max-md:border-b max-md:border-gray-200/80 max-md:bg-[#fafafa]/95 max-md:px-4 max-md:pb-4 max-md:backdrop-blur-md md:static md:z-auto md:mx-0 md:border-0 md:bg-transparent md:px-0 md:pb-0 md:backdrop-blur-none">
          <div className="w-full min-w-0 rounded-3xl border border-gray-100/80 bg-white p-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-black/[0.04] sm:p-5">
            <div className="grid w-full min-w-0 grid-cols-1 gap-3 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-6">
              <button
                type="button"
                onClick={() => navigate('/brands')}
                className="flex w-fit items-center gap-2 justify-self-start rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 shadow-sm transition hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98] lg:justify-self-auto"
              >
                <span className="text-base leading-none" aria-hidden>
                  ←
                </span>
                Brands
              </button>

              <div className="flex min-w-0 w-full flex-col gap-2">
                <div className="flex min-w-0 items-center gap-2 lg:justify-center">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-lg shadow-md shadow-emerald-600/20"
                    aria-hidden
                  >
                    🏷️
                  </span>
                  <h1 className="min-w-0 truncate text-lg font-bold tracking-tight text-gray-900 sm:text-xl md:text-2xl">
                    {brandTitle}
                  </h1>
                </div>
                <div className="relative w-full min-w-0">
                  <span
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    aria-hidden
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                  </span>
                  <input
                    placeholder="Search products..."
                    className="w-full min-w-0 rounded-full border border-gray-200 bg-gray-50/80 py-2.5 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-400/25"
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 justify-self-stretch sm:justify-end lg:flex-nowrap lg:justify-self-auto lg:shrink-0">
                <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/90 px-4 py-2 text-sm font-semibold text-emerald-900">
                  <span aria-hidden>📦</span>
                  {isLoading ? '…' : data?.length ?? 0} products
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/20 transition hover:from-black hover:to-gray-900 active:scale-[0.98] sm:flex-initial"
                >
                  <span className="text-lg leading-none">+</span>
                  Add product
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="max-md:-mx-4 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:px-4 md:mx-0 md:overflow-x-visible md:px-0"
              >
                <div className="min-w-[920px] md:min-w-0">
                  <div className={`${cardSurface} animate-pulse`}>
                    <div className="flex items-center gap-3 p-5">
                      <div className="h-10 flex-1 rounded-xl bg-gray-100" />
                      <div className="h-10 w-16 rounded-xl bg-gray-100" />
                      <div className="h-10 w-16 rounded-xl bg-gray-100" />
                      <div className="h-10 w-24 rounded-xl bg-gray-100" />
                      <div className="h-10 w-24 rounded-xl bg-gray-100" />
                      <div className="h-10 w-24 rounded-xl bg-gray-100" />
                    </div>
                  </div>
                </div>
              </div>
            ))}

          {!isLoading && emptyNoData && (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-8 py-16 text-center shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 text-2xl">
                📦
              </div>
              <p className="text-lg font-semibold text-gray-900">
                No products yet
              </p>
              <p className="mt-1 max-w-sm text-sm text-gray-500">
                Add your first product for this brand.
              </p>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-6 rounded-full bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-black"
              >
                Add product
              </button>
            </div>
          )}

          {!isLoading && emptyFromSearch && (
            <div className="rounded-3xl border border-gray-200 bg-white px-6 py-12 text-center text-gray-600 shadow-sm">
              <p className="font-medium text-gray-900">No matches</p>
              <p className="mt-1 text-sm text-gray-500">
                Try another search term.
              </p>
            </div>
          )}

          {!isLoading && filtered && filtered.length > 0 ? (
            <div className="max-md:-mx-4 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:px-4 max-md:pb-2 md:mx-0 md:overflow-x-visible md:px-0 md:pb-1">
              <div className="min-w-[920px] space-y-3 md:min-w-0">
                <div className="flex rounded-2xl border border-gray-100 bg-white/90 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-gray-500 shadow-sm ring-1 ring-black/[0.03]">
                  <div className="w-[20%] pl-1">Product</div>
                  <div className="w-[10%] text-center">MRP</div>
                  <div className="w-[10%] text-center">Qty</div>
                  <div className="w-[15%] text-center">Buy</div>
                  <div className="w-[15%] text-center">Wholesale</div>
                  <div className="w-[15%] text-center">Counter</div>
                  <div className="w-[10%] text-center">Action</div>
                </div>

                {filtered.map((item: any) => {
                  const m = calculateMargins(item);

                  return (
                    <div key={item.id} className={cardSurface}>
                      <div className="flex items-center justify-between gap-2 p-4 sm:gap-3 sm:p-5">
                        <div className="w-[20%] min-w-0">
                          <input
                            className={inputClass}
                            defaultValue={item.name}
                            onFocus={() => setEditingId(item.id)}
                            onBlur={(e) =>
                              handleChange(item.id, 'name', e.target.value)
                            }
                            onKeyDown={(e) =>
                              handleKeyDown(e, item.id, 'name')
                            }
                          />
                        </div>

                        <div className="w-[10%]">
                          <input
                            type="number"
                            className={inputNumberClass}
                            defaultValue={item.mrp}
                            onFocus={() => setEditingId(item.id)}
                            onBlur={(e) =>
                              handleChange(
                                item.id,
                                'mrp',
                                Number(e.target.value)
                              )
                            }
                            onKeyDown={(e) =>
                              handleKeyDown(e, item.id, 'mrp')
                            }
                          />
                        </div>

                        <div className="w-[10%]">
                          <input
                            type="number"
                            className={inputNumberClass}
                            defaultValue={item.quantityPerBag}
                            onFocus={() => setEditingId(item.id)}
                            onBlur={(e) =>
                              handleChange(
                                item.id,
                                'quantityPerBag',
                                Number(e.target.value)
                              )
                            }
                            onKeyDown={(e) =>
                              handleKeyDown(e, item.id, 'quantityPerBag')
                            }
                          />
                        </div>

                        <div className="w-[15%] text-center">
                          <input
                            type="number"
                            className={inputNumberClass}
                            defaultValue={item.buyRate}
                            onFocus={() => setEditingId(item.id)}
                            onBlur={(e) =>
                              handleChange(
                                item.id,
                                'buyRate',
                                Number(e.target.value)
                              )
                            }
                            onKeyDown={(e) =>
                              handleKeyDown(e, item.id, 'buyRate')
                            }
                          />
                          <div className="mt-1 text-[11px] text-gray-400">
                            ₹{getPerPiece(item.buyRate, item.quantityPerBag)}/pc
                          </div>
                          <div
                            className={`text-xs font-bold tabular-nums ${getColor(Number(m.buy))}`}
                          >
                            {m.buy}%
                          </div>
                        </div>

                        <div className="w-[15%] text-center">
                          <input
                            type="number"
                            className={inputNumberClass}
                            defaultValue={item.wholesaleRate}
                            onFocus={() => setEditingId(item.id)}
                            onBlur={(e) =>
                              handleChange(
                                item.id,
                                'wholesaleRate',
                                Number(e.target.value)
                              )
                            }
                            onKeyDown={(e) =>
                              handleKeyDown(e, item.id, 'wholesaleRate')
                            }
                          />
                          <div className="mt-1 text-[11px] text-gray-400">
                            ₹
                            {getPerPiece(
                              item.wholesaleRate,
                              item.quantityPerBag
                            )}
                            /pc
                          </div>
                          <div
                            className={`text-xs font-bold tabular-nums ${getColor(Number(m.wholesale))}`}
                          >
                            {m.wholesale}%
                          </div>
                        </div>

                        <div className="w-[15%] text-center">
                          <input
                            type="number"
                            className={inputNumberClass}
                            defaultValue={item.counterSaleRate}
                            onFocus={() => setEditingId(item.id)}
                            onBlur={(e) =>
                              handleChange(
                                item.id,
                                'counterSaleRate',
                                Number(e.target.value)
                              )
                            }
                            onKeyDown={(e) =>
                              handleKeyDown(e, item.id, 'counterSaleRate')
                            }
                          />
                          <div className="mt-1 text-[11px] text-gray-400">
                            ₹
                            {getPerPiece(
                              item.counterSaleRate,
                              item.quantityPerBag
                            )}
                            /pc
                          </div>
                          <div
                            className={`text-xs font-bold tabular-nums ${getColor(Number(m.counter))}`}
                          >
                            {m.counter}%
                          </div>
                        </div>

                        <div className="flex w-[10%] justify-center">
                          <button
                            type="button"
                            onClick={() => deleteMutation.mutate(item.id)}
                            className="rounded-full px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {open && (
        <AddProductModal
          onClose={() => setOpen(false)}
          onAdd={async (payload) => {
            await createMutation.mutateAsync(payload);
          }}
        />
      )}
    </div>
  );
}
