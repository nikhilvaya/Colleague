import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  CheckCircle2,
  LogOut,
  MessageSquarePlus,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  GIRLS_TOPS,
  SHOPPING_CATEGORIES,
  SHOPPING_PERKS,
  parseReviewsTxt,
} from '../data/shoppingData';
import { REVIEWS_SCRIPT_URL } from '../config/reviewsConfig';
import { TopIllustration } from '../components/TopIllustration';

function mergeReviewLists(...lists) {
  const seen = new Set();
  const merged = [];
  for (const list of lists) {
    for (const rev of list || []) {
      if (!rev || !rev.id || seen.has(rev.id)) continue;
      seen.add(rev.id);
      merged.push(rev);
    }
  }
  return merged;
}

const isLocalHost = () =>
  typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname);

function StarRow({ rating, size = 'w-4 h-4' }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${star <= Math.round(rating)
              ? 'text-amber-400 fill-amber-400'
              : 'text-slate-200 fill-slate-200'
            }`}
        />
      ))}
    </div>
  );
}

function ProductVisual({ product, activeColor, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageSrc && !imgFailed) {
    return (
      <img
        src={product.imageSrc}
        alt={product.name}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover object-top ${className}`}
      />
    );
  }

  return (
    <div className="w-40 h-44 flex items-center justify-center">
      <TopIllustration
        styleKey={product.styleKey}
        color={activeColor}
        accent={product.accentColor}
      />
    </div>
  );
}

export function ShoppingPage({ onNavigate, onLogout }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedColors, setSelectedColors] = useState({});

  // Cart state
  const [bagItems, setBagItems] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

  // Product detail & reviews modal
  const [activeProduct, setActiveProduct] = useState(null);
  const [activeSize, setActiveSize] = useState('M');

  // Persisted .txt reviews state
  const [txtReviews, setTxtReviews] = useState([]);
  const [persistedToFile, setPersistedToFile] = useState(true);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  const [reviewFilter, setReviewFilter] = useState('all');

  // Write-a-review form state
  const [customerName, setCustomerName] = useState('');
  const [reviewProductId, setReviewProductId] = useState('general');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const loadReviews = useCallback(async () => {
    setIsLoadingReviews(true);
    try {
      let baseReviews = [];
      let scriptReviews = [];
      let hasWritableTxt = false;

      if (isLocalHost()) {
        try {
          const res = await fetch('/api/reviews', { cache: 'no-store' });
          const contentType = res.headers.get('content-type') || '';
          if (res.ok && contentType.includes('application/json')) {
            const data = await res.json();
            if (Array.isArray(data.reviews)) {
              baseReviews = data.reviews;
              hasWritableTxt = true;
            }
          }
        } catch {
          // Fall back to static reviews.txt below
        }
      }

      if (!hasWritableTxt) {
        try {
          const txtRes = await fetch('/reviews.txt', { cache: 'no-store' });
          if (txtRes.ok) {
            baseReviews = parseReviewsTxt(await txtRes.text());
          }
        } catch {
          // Ignore static file fetch error
        }
      }

      if (REVIEWS_SCRIPT_URL) {
        try {
          const scriptRes = await fetch(REVIEWS_SCRIPT_URL, { cache: 'no-store' });
          if (scriptRes.ok) {
            const scriptData = await scriptRes.json();
            if (scriptData.ok && Array.isArray(scriptData.reviews)) {
              scriptReviews = scriptData.reviews;
              hasWritableTxt = true;
            }
          }
        } catch {
          // Ignore Apps Script read error and keep static reviews visible
        }
      }

      setPersistedToFile(hasWritableTxt);
      setTxtReviews(mergeReviewLists(baseReviews, scriptReviews));
    } finally {
      setIsLoadingReviews(false);
    }
  }, []);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
        setIsBagOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const enrichedProducts = useMemo(() => {
    return GIRLS_TOPS.map((product) => {
      const extraFromTxt = txtReviews
        .filter((r) => r.productId === product.id)
        .map((r) => ({
          id: r.id,
          customerName: r.customerName,
          rating: r.rating,
          date: r.date,
          comment: r.comment,
          fromTxt: true,
        }));
      const allProductReviews = [...extraFromTxt.reverse(), ...product.reviews];
      const avgRating =
        allProductReviews.length > 0
          ? Number(
            (
              allProductReviews.reduce((sum, r) => sum + r.rating, 0) /
              allProductReviews.length
            ).toFixed(1)
          )
          : product.rating;

      return {
        ...product,
        allReviews: allProductReviews,
        computedRating: avgRating,
      };
    });
  }, [txtReviews]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = enrichedProducts.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.computedRating - a.computedRating);
    } else if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [enrichedProducts, searchQuery, selectedCategory, sortBy]);

  const displayedTxtReviews = useMemo(() => {
    const reversed = [...txtReviews].reverse();
    if (reviewFilter === 'all') return reversed;
    return reversed.filter((r) => r.productId === reviewFilter);
  }, [txtReviews, reviewFilter]);

  const overallStats = useMemo(() => {
    const total = txtReviews.length;
    if (!total) return { average: 5.0, total: 0, breakdown: [0, 0, 0, 0, 0] };
    const sum = txtReviews.reduce((acc, r) => acc + r.rating, 0);
    const counts = [5, 4, 3, 2, 1].map(
      (star) => txtReviews.filter((r) => r.rating === star).length
    );
    return {
      average: Number((sum / total).toFixed(1)),
      total,
      breakdown: counts,
    };
  }, [txtReviews]);

  const handleAddToBag = (product, size = 'M') => {
    const chosenColor = selectedColors[product.id] || product.primaryColor;
    setBagItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === chosenColor
      );
      if (existing) {
        return prev.map((item) =>
          item === existing ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, size, color: chosenColor, qty: 1 }];
    });
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { y: 0.7 },
      colors: ['#e11d48', '#f59e0b', '#fb7185'],
    });
  };

  const handleUpdateQty = (idx, delta) => {
    setBagItems((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);
  const bagSubtotal = bagItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  const submitReview = async (e, overrideProduct = null) => {
    e.preventDefault();
    const targetId = overrideProduct ? overrideProduct.id : reviewProductId;
    const targetName = overrideProduct
      ? overrideProduct.name
      : GIRLS_TOPS.find((p) => p.id === targetId)?.name ||
      'Overall Shopping Experience';

    if (!customerName.trim() || !reviewComment.trim()) {
      setSubmitStatus({
        ok: false,
        message: 'Please enter your name and review comment.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    const payload = {
      customerName: customerName.trim(),
      productId: targetId,
      productName: targetName,
      rating: reviewRating,
      comment: reviewComment.trim(),
    };

    try {
      let data = null;

      if (isLocalHost()) {
        const res = await fetch('/api/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          throw new Error('Local review server is unavailable.');
        }
        data = await res.json();
      } else {
        if (!REVIEWS_SCRIPT_URL) {
          throw new Error(
            'Production reviews endpoint is not configured yet (add your Google Apps Script URL).'
          );
        }
        // Use text/plain to avoid CORS OPTIONS preflight on Google Apps Script
        const scriptRes = await fetch(REVIEWS_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        if (!scriptRes.ok) {
          throw new Error(`Review service returned status ${scriptRes.status}`);
        }
        data = await scriptRes.json();
        if (!data?.ok) {
          throw new Error(data?.error || 'Could not save review to reviews.txt');
        }
      }

      if (data?.review) {
        setTxtReviews((prev) => mergeReviewLists(prev, [data.review]));
      } else {
        await loadReviews();
      }
      setPersistedToFile(true);
      setCustomerName('');
      setReviewComment('');
      setReviewRating(5);
      setSubmitStatus({
        ok: true,
        message: 'Thank you! Your review is saved and visible to all customers.',
      });
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.72 },
        colors: ['#e11d48', '#f59e0b', '#fb7185'],
      });
    } catch (err) {
      setSubmitStatus({
        ok: false,
        message: err?.message || 'Unable to save review right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderReviewForm = (overrideProduct = null) => (
    <form
      onSubmit={(e) => submitReview(e, overrideProduct)}
      className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4"
    >
      <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-lg">
        <MessageSquarePlus className="w-5 h-5 text-rose-600" />
        <span>
          {overrideProduct
            ? `Review ${overrideProduct.name}`
            : 'Add Your Review'}
        </span>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Your Name
        </label>
        <input
          type="text"
          required
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-400"
        />
      </div>

      {!overrideProduct && (
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Product / Topic
          </label>
          <select
            value={reviewProductId}
            onChange={(e) => setReviewProductId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-rose-400"
          >
            <option value="general">Overall Shopping Experience</option>
            {GIRLS_TOPS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <span className="block text-xs font-semibold text-slate-700 mb-1.5">
          Rating
        </span>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setReviewRating(star)}
              aria-label={`Rate ${star} stars`}
              className="p-1 cursor-pointer transition-transform hover:scale-110"
            >
              <Star
                className={`w-6 h-6 ${star <= reviewRating
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-slate-300 fill-slate-200'
                  }`}
              />
            </button>
          ))}
          <span className="text-xs font-bold text-slate-700 ml-2">
            {reviewRating} / 5
          </span>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Your Review
        </label>
        <textarea
          required
          rows={3}
          value={reviewComment}
          onChange={(e) => setReviewComment(e.target.value)}
          placeholder="Share what you loved about the fit, fabric, or shopping experience…"
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-400 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2.5 rounded-full text-sm font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-sm cursor-pointer disabled:opacity-60 transition-colors"
      >
        {isSubmitting ? 'Posting Review…' : 'Post Review ⭐'}
      </button>

      {submitStatus && (
        <div
          className={`text-xs rounded-xl px-3.5 py-2.5 border flex items-start gap-2 ${submitStatus.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{submitStatus.message}</span>
        </div>
      )}
    </form>
  );

  const activeModalProduct = activeProduct
    ? enrichedProducts.find((p) => p.id === activeProduct.id) || activeProduct
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-rose-50/40 to-slate-50 text-slate-900 flex flex-col">
      {/* Crisp White Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-sm">
        <nav className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            aria-label="Back to Celebration"
            className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Back to Celebration</span>
            <span className="sm:hidden">Back</span>
          </button>

          <div className="flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 text-slate-900 font-display font-bold text-xs sm:text-base tracking-tight">
            <span className="shrink-0" aria-hidden="true">🛍️</span>
            <span className="truncate">Bloom &amp; Rose Boutique</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Bag ({bagCount})</span>
            </button>

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                aria-label="Logout"
                className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </nav>
      </header>

      <main className="flex-1 px-3 sm:px-4 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Boutique Hero */}
          <section className="bg-white border border-slate-200 rounded-[28px] p-6 sm:p-10 text-center shadow-sm relative overflow-hidden">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-rose-50 text-rose-600 border border-rose-200 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Girls’ Top Collection • 10 Curated Fits</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
              Shop Her Favorite Tops 🛍️💖
            </h1>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-7">
              Browse 10 curated girls’ tops with customer ratings &amp; reviews inside each item — and share your own review below.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-left">
              {SHOPPING_PERKS.map((perk) => (
                <div
                  key={perk.title}
                  className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-start gap-2.5"
                >
                  <span className="text-xl shrink-0" aria-hidden="true">
                    {perk.emoji}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      {perk.title}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {perk.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Search, Category Filter & Sort */}
          <section aria-label="Filter girls tops" className="space-y-5">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tops, fabrics, styles…"
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-400 shadow-sm"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {SHOPPING_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${selectedCategory === cat
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                  >
                    {cat}
                  </button>
                ))}

                <select
                  aria-label="Sort tops"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer shadow-sm"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="rating">Sort: Top Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* 10 Girls' Tops Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product, index) => {
                const activeColor =
                  selectedColors[product.id] || product.primaryColor;
                const discount = Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                  100
                );
                const topReview = product.allReviews[0];

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.35, delay: (index % 4) * 0.04 }}
                    className="bg-white rounded-3xl p-4 flex flex-col justify-between border border-slate-200 hover:border-rose-300 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                  >
                    <div>
                      {/* Visual Stage */}
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProduct(product);
                          setActiveSize(product.sizes[1] || product.sizes[0]);
                        }}
                        className="w-full relative rounded-2xl bg-slate-50 border border-slate-100 aspect-[3/4] flex items-center justify-center overflow-hidden cursor-pointer group"
                      >
                        <ProductVisual
                          product={product}
                          activeColor={activeColor}
                          className="group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-600 text-white shadow-sm">
                          {product.badge}
                        </span>
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-slate-800 border border-slate-200 shadow-sm">
                          {discount}% OFF
                        </span>
                      </button>

                      {/* Brand & Color Swatches */}
                      <div className="flex items-center justify-between mt-3 px-0.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                          {product.brand} • {product.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {product.colors.map((c) => (
                            <button
                              key={c}
                              type="button"
                              aria-label={`Select color ${c} for ${product.name}`}
                              onClick={() =>
                                setSelectedColors((prev) => ({
                                  ...prev,
                                  [product.id]: c,
                                }))
                              }
                              style={{ backgroundColor: c }}
                              className={`w-4 h-4 rounded-full border cursor-pointer transition-transform ${activeColor === c
                                  ? 'border-slate-900 scale-115 ring-2 ring-rose-300'
                                  : 'border-slate-300'
                                }`}
                            />
                          ))}
                        </div>
                      </div>

                      <h2 className="font-display text-lg font-extrabold text-slate-900 mt-1 leading-snug">
                        {product.name}
                      </h2>

                      {/* Rating Row */}
                      <div className="flex items-center gap-2 mt-1.5">
                        <StarRow rating={product.computedRating} size="w-3.5 h-3.5" />
                        <span className="text-xs font-bold text-slate-800">
                          {product.computedRating}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          ({product.allReviews.length} reviews)
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="font-display text-lg font-extrabold text-slate-900">
                          ₹{product.price}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{product.originalPrice}
                        </span>
                      </div>

                      {/* Snippet of Top Inside Review */}
                      {topReview && (
                        <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-left">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] font-bold text-slate-800 truncate">
                              {topReview.customerName}
                            </span>
                            <StarRow rating={topReview.rating} size="w-3 h-3" />
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                            &ldquo;{topReview.comment}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProduct(product);
                          setActiveSize(product.sizes[1] || product.sizes[0]);
                        }}
                        className="py-2 px-3 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 cursor-pointer transition-colors"
                      >
                        Reviews ({product.allReviews.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddToBag(product, 'M')}
                        className="py-2 px-3 rounded-full text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-sm cursor-pointer transition-colors"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>

          {/* Customer Reviews Section Saved in reviews.txt */}
          <section
            id="customer-reviews"
            className="bg-white border border-slate-200 rounded-[28px] p-5 sm:p-8 shadow-sm space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rose-600 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Public Customer Feedback</span>
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
                  Customer Reviews &amp; Ratings ⭐💖
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {persistedToFile
                    ? 'Every review submitted below is saved permanently, visible to all customers, and stays on refresh.'
                    : 'Showing verified reviews. Connect the Apps Script endpoint to enable live review submissions.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Summary + Write Review Form */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="font-display text-4xl font-extrabold text-slate-900">
                        {overallStats.average}
                      </div>
                      <StarRow rating={overallStats.average} size="w-4 h-4" />
                      <div className="text-[11px] text-slate-500 mt-1">
                        {overallStats.total} total reviews
                      </div>
                    </div>

                    <div className="flex-1 space-y-1.5">
                      {[5, 4, 3, 2, 1].map((star, idx) => {
                        const count = overallStats.breakdown[idx];
                        const pct = overallStats.total
                          ? Math.round((count / overallStats.total) * 100)
                          : 0;
                        return (
                          <div key={star} className="flex items-center gap-2 text-xs">
                            <span className="w-6 text-slate-700 font-bold">
                              {star}★
                            </span>
                            <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-400"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="w-6 text-right text-slate-500">
                              {count}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Add Review Form */}
                {renderReviewForm()}
              </div>

              {/* Reviews Feed */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    All Customer Reviews ({displayedTxtReviews.length})
                  </h3>

                  <select
                    aria-label="Filter reviews by product"
                    value={reviewFilter}
                    onChange={(e) => setReviewFilter(e.target.value)}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer shadow-sm"
                  >
                    <option value="all">All Products &amp; Store</option>
                    <option value="general">Overall Shopping Experience</option>
                    {GIRLS_TOPS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {isLoadingReviews ? (
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-500">
                    Loading customer reviews…
                  </div>
                ) : displayedTxtReviews.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-500">
                    No reviews yet for this filter. Be the first to leave one!
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
                    {displayedTxtReviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-slate-900">
                              {rev.customerName}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                              {rev.productName}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">
                            {rev.date}
                          </span>
                        </div>
                        <StarRow rating={rev.rating} size="w-3.5 h-3.5" />
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Product Detail & Inside Reviews Modal */}
      <AnimatePresence>
        {activeModalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[90svh] overflow-y-auto bg-white border border-slate-200 shadow-2xl rounded-3xl p-5 sm:p-7 space-y-6"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product details"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 rounded-2xl bg-slate-50 border border-slate-200 aspect-[3/4] overflow-hidden flex items-center justify-center">
                  <ProductVisual
                    product={activeModalProduct}
                    activeColor={
                      selectedColors[activeModalProduct.id] ||
                      activeModalProduct.primaryColor
                    }
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200 inline-block">
                    {activeModalProduct.brand} • {activeModalProduct.category}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900">
                    {activeModalProduct.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <StarRow rating={activeModalProduct.computedRating} />
                    <span className="text-sm font-bold text-slate-800">
                      {activeModalProduct.computedRating} / 5
                    </span>
                    <span className="text-xs text-slate-500">
                      ({activeModalProduct.allReviews.length} reviews)
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-extrabold text-slate-900">
                      ₹{activeModalProduct.price}
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      ₹{activeModalProduct.originalPrice}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeModalProduct.description}
                  </p>
                  <div className="text-xs text-slate-500">
                    Fabric:{' '}
                    <span className="text-slate-900 font-semibold">
                      {activeModalProduct.fabric}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-1.5">
                      Select Size
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeModalProduct.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setActiveSize(size)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${activeSize === size
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
                            }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToBag(activeModalProduct, activeSize)}
                    className="px-6 py-2.5 rounded-full text-sm font-bold bg-rose-600 hover:bg-rose-700 text-white inline-flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Size {activeSize} to Bag</span>
                  </button>
                </div>
              </div>

              {/* Reviews Inside Product */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h4 className="font-display text-lg font-bold text-slate-900">
                  Ratings &amp; Reviews for {activeModalProduct.name}
                </h4>
                <div className="space-y-3">
                  {activeModalProduct.allReviews.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">
                            {r.customerName}
                          </span>
                          {r.sizeBought && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                              Size {r.sizeBought}
                            </span>
                          )}
                          {r.fromTxt && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                              Verified Customer
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{r.date}</span>
                      </div>
                      <StarRow rating={r.rating} size="w-3.5 h-3.5" />
                      <p className="text-xs sm:text-sm text-slate-700">
                        {r.comment}
                      </p>
                    </div>
                  ))}
                </div>
                {renderReviewForm(activeModalProduct)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shopping Bag Drawer */}
      <AnimatePresence>
        {isBagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBagOpen(false)}
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-end overscroll-contain"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-white border-l border-slate-200 p-5 sm:p-6 flex flex-col justify-between shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="font-display text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-rose-600" />
                  <span>Your Shopping Bag ({bagCount})</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBagOpen(false)}
                  aria-label="Close bag"
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                {bagItems.length === 0 ? (
                  <div className="text-center py-12 text-sm text-slate-500">
                    Your bag is empty — add any cute top from the collection! 🛍️
                  </div>
                ) : (
                  bagItems.map((item, idx) => (
                    <div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      className="rounded-2xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-3"
                    >
                      <div className="w-16 h-20 shrink-0 rounded-xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center">
                        <ProductVisual
                          product={item.product}
                          activeColor={item.color}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">
                          {item.product.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          Size {item.size} • ₹{item.product.price}
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(idx, -1)}
                            aria-label="Decrease quantity"
                            className="p-1 rounded-full bg-white border border-slate-200 text-slate-700 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-slate-900">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(idx, 1)}
                            aria-label="Increase quantity"
                            className="p-1 rounded-full bg-white border border-slate-200 text-slate-700 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(idx, -item.qty)}
                        aria-label="Remove item"
                        className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-display text-xl font-extrabold text-slate-900">
                    ₹{bagSubtotal}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={bagItems.length === 0}
                  onClick={() => {
                    confetti({
                      particleCount: 90,
                      spread: 80,
                      origin: { y: 0.7 },
                      colors: ['#e11d48', '#f59e0b', '#fb7185'],
                    });
                    setBagItems([]);
                    setIsBagOpen(false);
                  }}
                  className="w-full py-3 rounded-full text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white cursor-pointer disabled:opacity-40 transition-colors"
                >
                  Place Gift Order 💖
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
