import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Package, Plus } from 'lucide-react';
import ImageField from '@/components/ImageField';
import { adminApi } from '@/lib/api';
import { isValidImageUrl } from '@/lib/cloudinary';
import type { Product, ProductSport } from '@sv/types';
import { SPORTS, SPORT_CATEGORIES } from '@sv/types';

interface FormState {
  id: string;
  name: string;
  sport: ProductSport;
  category: string;
  brand: string;
  series: string;
  variant: string;
  description: string;
  price: string;
  imageUrl: string;
  available: boolean;
}

const EMPTY_FORM: FormState = {
  id: '',
  name: '',
  sport: 'Cricket',
  category: '',
  brand: '',
  series: '',
  variant: '',
  description: '',
  price: '',
  imageUrl: '',
  available: true,
};

function formFromProduct(p: Product): FormState {
  return {
    id: p._id,
    name: p.name,
    sport: p.sport,
    category: p.category,
    brand: p.brand,
    series: p.series ?? '',
    variant: p.variant ?? '',
    description: p.description,
    price: String(p.pricePaise / 100),
    imageUrl: p.images[0] ?? '',
    available: p.available,
  };
}

/** Product image: admin-uploaded photo first, brand logo as the catalog default. */
function productImage(p: Product): string | undefined {
  return p.images[0] || p.brandLogoPath;
}

const inputCls =
  'w-full rounded-xl border border-teal-deep/15 bg-cream px-3.5 py-2.5 text-sm text-teal-deep focus:outline-none focus:border-teal-deep';
const labelCls = 'block text-[11px] font-bold uppercase tracking-wider text-teal-deep/60 mb-1';

function Thumbnail({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="w-11 h-11 rounded-lg border border-teal-deep/10 bg-white flex items-center justify-center overflow-hidden shrink-0">
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-contain p-1" loading="lazy" />
      ) : (
        <Package className="w-5 h-5 text-teal-deep/30" aria-hidden="true" />
      )}
    </div>
  );
}

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [form, setForm] = useState<FormState | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (search: string) => {
    setLoading(true);
    setError(null);
    try {
      const page = await adminApi.products({ ...(search ? { q: search } : {}), pageSize: '50' });
      setItems(page.items);
      setTotal(page.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load products.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load('');
  }, [load]);

  function openCreate() {
    setForm({ ...EMPTY_FORM });
    setIsNew(true);
    setFormError(null);
  }

  function openEdit(p: Product) {
    setForm(formFromProduct(p));
    setIsNew(false);
    setFormError(null);
  }

  function closeForm() {
    setForm(null);
    setFormError(null);
  }

  async function toggleAvailable(p: Product) {
    setBusy(p._id);
    setError(null);
    try {
      const { product } = await adminApi.updateProduct(p._id, { available: !p.available });
      setItems((prev) => prev.map((row) => (row._id === product._id ? product : row)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update availability.');
    } finally {
      setBusy(null);
    }
  }

  async function saveForm(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    if (!isValidImageUrl(form.imageUrl)) {
      setFormError('Enter a valid https image URL before saving.');
      return;
    }
    setSaving(true);
    setFormError(null);
    const input = {
      name: form.name.trim(),
      sport: form.sport,
      category: form.category.trim(),
      brand: form.brand.trim(),
      series: form.series.trim(),
      variant: form.variant.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      images: form.imageUrl.trim() ? [form.imageUrl.trim()] : [],
      available: form.available,
    };
    try {
      if (isNew) {
        await adminApi.createProduct(form.id.trim(), input);
      } else {
        await adminApi.updateProduct(form.id, input);
      }
      closeForm();
      await load(q);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not save product.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase">Products</h1>
          <p className="text-sm text-teal-deep/70 mt-1">
            {total} in catalog. Unavailable products are hidden from the storefront.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void load(q);
            }}
            className="flex gap-2"
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="rounded-xl border border-teal-deep/15 bg-cream-card px-3.5 py-2.5 text-sm focus:outline-none focus:border-teal-deep"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-cream-card border border-teal-deep/15 text-teal-deep text-xs font-bold uppercase tracking-wider"
            >
              Search
            </button>
          </form>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-deep text-cream text-xs font-bold uppercase tracking-wider hover:bg-eyellow hover:text-teal-deep transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>New product</span>
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 text-red-900 text-sm px-4 py-3">
          {error}
        </p>
      )}
      <div className="rounded-2xl bg-cream-card border border-teal-deep/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[820px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-teal-deep/60 border-b border-teal-deep/10">
              <th className="px-4 py-3 w-16">
                <span className="sr-only">Image</span>
              </th>
              <th className="px-3 py-3">Product</th>
              <th className="px-3 py-3">Sport / Category</th>
              <th className="px-3 py-3 text-right">Price</th>
              <th className="px-3 py-3">Availability</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-teal-deep/60">
                  Loading...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-teal-deep/60">
                  No products found.
                </td>
              </tr>
            ) : (
              items.map((p) => (
                <tr key={p._id} className="border-b border-teal-deep/5 last:border-0">
                  <td className="pl-4 pr-0 py-2.5">
                    <Thumbnail src={productImage(p)} alt="" />
                  </td>
                  <td className="px-3 py-3">
                    <div className="font-semibold leading-snug">{p.name}</div>
                    <div className="font-mono text-[11px] text-teal-deep/50 mt-0.5">{p._id}</div>
                  </td>
                  <td className="px-3 py-3 text-teal-deep/70">
                    {p.sport} / {p.category}
                  </td>
                  <td className="px-3 py-3 text-right whitespace-nowrap">
                    ₹{(p.pricePaise / 100).toLocaleString('en-IN')}
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      disabled={busy === p._id}
                      onClick={() => toggleAvailable(p)}
                      title={p.available ? 'Click to hide from storefront' : 'Click to list on storefront'}
                      className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors disabled:opacity-50 ${
                        p.available
                          ? 'bg-green-100 text-green-900 hover:bg-green-200'
                          : 'bg-stone-200 text-stone-600 hover:bg-stone-300'
                      }`}
                    >
                      {p.available ? 'Available' : 'Unavailable'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="px-3 py-1.5 rounded-full border border-teal-deep/20 text-teal-deep text-[11px] font-bold uppercase tracking-wider hover:border-teal-deep transition-colors"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-teal-deep/40 p-4">
          <form
            onSubmit={saveForm}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream-card border border-teal-deep/10 p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold uppercase">
                {isNew ? 'New product' : 'Edit product'}
              </h2>
              <button
                type="button"
                onClick={closeForm}
                className="text-xs font-bold uppercase tracking-wider text-teal-deep/60 hover:text-teal-deep"
              >
                Close
              </button>
            </div>

            {formError && (
              <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 text-red-900 text-sm px-4 py-3">
                {formError}
              </p>
            )}

            {isNew && (
              <div>
                <label className={labelCls} htmlFor="p-id">
                  Product ID *
                </label>
                <input
                  id="p-id"
                  required
                  value={form.id}
                  onChange={(e) => setForm({ ...form, id: e.target.value })}
                  placeholder="e.g. cri-bat-sg-01"
                  className={inputCls}
                />
              </div>
            )}

            <div>
              <label className={labelCls} htmlFor="p-name">
                Name *
              </label>
              <input
                id="p-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls} htmlFor="p-sport">
                  Sport *
                </label>
                <select
                  id="p-sport"
                  value={form.sport}
                  onChange={(e) => setForm({ ...form, sport: e.target.value as ProductSport })}
                  className={inputCls}
                >
                  {SPORTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="p-category">
                  Category *
                </label>
                <input
                  id="p-category"
                  required
                  list="p-category-options"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={inputCls}
                />
                <datalist id="p-category-options">
                  {SPORT_CATEGORIES[form.sport].map((cat) => (
                    <option key={cat} value={cat} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className={labelCls} htmlFor="p-brand">
                  Brand *
                </label>
                <input
                  id="p-brand"
                  required
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="p-series">
                  Series
                </label>
                <input
                  id="p-series"
                  value={form.series}
                  onChange={(e) => setForm({ ...form, series: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="p-variant">
                  Variant
                </label>
                <input
                  id="p-variant"
                  value={form.variant}
                  onChange={(e) => setForm({ ...form, variant: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="p-price">
                  Price (INR) *
                </label>
                <input
                  id="p-price"
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>

            <ImageField
              value={form.imageUrl}
              onChange={(url) => setForm({ ...form, imageUrl: url })}
            />

            <div>
              <label className={labelCls} htmlFor="p-desc">
                Description
              </label>
              <textarea
                id="p-desc"
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className={inputCls}
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
              />
              <span>Available on storefront</span>
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeForm}
                className="px-4 py-2.5 rounded-full border border-teal-deep/20 text-xs font-bold uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-full bg-teal-deep text-cream text-xs font-bold uppercase tracking-wider hover:bg-eyellow hover:text-teal-deep transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : isNew ? 'Create product' : 'Save changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
