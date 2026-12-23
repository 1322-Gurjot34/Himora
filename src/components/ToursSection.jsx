import { useMemo, useState } from 'react'
import { Star, Clock, MapPin, CheckCircle2, SlidersHorizontal } from 'lucide-react'
import { formatINR } from '../data/travelData'

const CATEGORIES = ['All', 'Weekend', 'Family', 'Adventure', 'Honeymoon', 'Spiritual', 'Offbeat']

export default function ToursSection({
  packages,
  externalStateFilter,
  onClearExternalState,
  onViewPackage,
  onBookPackage,
}) {
  const [category, setCategory] = useState('All')
  const [stateFilter, setStateFilter] = useState('All')
  const [sortBy, setSortBy] = useState('recommended')

  const activeState = externalStateFilter || stateFilter

  const filteredPackages = useMemo(() => {
    const list = packages.filter((pkg) => {
      if (activeState !== 'All' && pkg.state !== activeState) return false
      if (category !== 'All' && pkg.category !== category) return false
      return true
    })
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'duration') return [...list].sort((a, b) => a.days - b.days)
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [packages, activeState, category, sortBy])

  const handleStateClick = (st) => {
    if (externalStateFilter) onClearExternalState()
    setStateFilter(st)
  }

  return (
    <section id="tours" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E9641B]">
              Curated Packages · INR Pricing
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold tracking-tight text-[#141414] leading-[1.12]">
              Handpicked Tour Packages
            </h2>
            <p className="mt-3 text-[15px] text-[#666666] leading-relaxed">
              Verified mountain stays, experienced Himalayan drivers, transparent pricing, and
              instant reservation options for Indian families, couples, and groups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl bg-[#F7F6F4] p-1 border border-[#E8E5E0]">
              {['All', 'Himachal Pradesh', 'Uttarakhand'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => handleStateClick(st)}
                  className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                    activeState === st
                      ? 'bg-white text-[#141414] shadow-sm'
                      : 'text-[#666666] hover:text-[#141414]'
                  }`}
                >
                  {st === 'Himachal Pradesh' ? 'Himachal' : st}
                </button>
              ))}
            </div>

            <div className="relative inline-flex items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#777777] absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort packages"
                className="rounded-xl border border-[#E8E5E0] bg-white pl-8 pr-4 py-2 text-[12.5px] font-semibold text-[#141414] focus:outline-none focus:border-[#E9641B] cursor-pointer"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration">Shortest First</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2 thin-scroll">
          {CATEGORIES.map((cat) => {
            const active = category === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold border transition cursor-pointer ${
                  active
                    ? 'border-[#141414] bg-[#141414] text-white'
                    : 'border-[#E5E1DB] bg-white text-[#4E4E4E] hover:border-[#E9641B] hover:text-[#E9641B]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Tour cards */}
        {filteredPackages.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-[#F7F6F4] p-12 text-center">
            <p className="text-base font-bold text-[#141414]">No packages match that combination.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('All')
                handleStateClick('All')
              }}
              className="mt-4 rounded-xl bg-[#E9641B] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Reset Package Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => {
              const savings = Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)
              return (
                <article
                  key={pkg.id}
                  className="group rounded-[22px] bg-white border border-[#E8E5E0] overflow-hidden shadow-[0_4px_20px_rgba(20,20,20,0.03)] hover:shadow-[0_16px_36px_rgba(20,20,20,0.09)] transition duration-300 flex flex-col"
                >
                  <div
                    onClick={() => onViewPackage(pkg)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE9E4] cursor-pointer"
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="rounded-full bg-[#E9641B] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                        {pkg.badge}
                      </span>
                      <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#141414]">
                        {pkg.category}
                      </span>
                    </div>
                    <div className="absolute bottom-0 right-0 notch-tab pl-3.5 pr-3 pt-1.5 pb-1 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      <span className="text-[12px] font-bold text-[#141414]">{pkg.rating}</span>
                      <span className="text-[11px] text-[#777777]">({pkg.reviews})</span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-[12px] font-semibold text-[#666666]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#E9641B]" />
                        {pkg.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#888888] shrink-0" />
                        Ex-{pkg.pickup[0]}
                      </span>
                    </div>

                    <h3
                      onClick={() => onViewPackage(pkg)}
                      className="mt-2.5 text-[18px] font-extrabold text-[#141414] leading-snug cursor-pointer group-hover:text-[#E9641B] transition"
                    >
                      {pkg.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#666666] line-clamp-2">{pkg.subtitle}</p>

                    <div className="mt-4 space-y-1.5">
                      {pkg.inclusions.slice(0, 3).map((item) => (
                        <div key={item} className="flex items-center gap-2 text-[12.5px] text-[#444444]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1F8A5B] shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="flex items-end justify-between gap-2 border-t border-[#F0EDE8] pt-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[12px] text-[#8A8A8A] line-through">
                              {formatINR(pkg.originalPrice)}
                            </span>
                            <span className="rounded-md bg-[#E8F7EE] px-1.5 py-0.5 text-[10.5px] font-bold text-[#147A4E]">
                              Save {savings}%
                            </span>
                          </div>
                          <p className="text-[21px] font-extrabold text-[#141414] leading-tight">
                            {formatINR(pkg.price)}
                            <span className="text-[11.5px] font-medium text-[#777777]"> / person</span>
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold text-[#666666] text-right">
                          {pkg.batchTag}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onViewPackage(pkg)}
                          className="rounded-xl border border-[#DDD8D0] bg-white px-3 py-2.5 text-[13px] font-semibold text-[#141414] hover:border-[#141414] transition cursor-pointer"
                        >
                          View Itinerary
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookPackage(pkg)}
                          className="rounded-xl bg-[#E9641B] px-3 py-2.5 text-[13px] font-semibold text-white hover:bg-[#D35512] transition cursor-pointer"
                        >
                          Reserve Now
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
