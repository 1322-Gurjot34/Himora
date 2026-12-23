import { useMemo, useState } from 'react'
import { MapPin, Calendar, Mountain } from 'lucide-react'
import { formatINR } from '../data/travelData'

const STATE_TABS = ['All', 'Himachal Pradesh', 'Uttarakhand']
const VIBE_FILTERS = ['All', 'Adventure', 'Spiritual', 'Honeymoon', 'Family', 'Offbeat']

export default function DestinationsSection({
  destinations,
  searchQuery,
  onClearSearch,
  onSelectDestination,
}) {
  const [stateFilter, setStateFilter] = useState('All')
  const [vibeFilter, setVibeFilter] = useState('All')

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return destinations.filter((d) => {
      if (stateFilter !== 'All' && d.state !== stateFilter) return false
      if (vibeFilter !== 'All' && !d.vibes.includes(vibeFilter)) return false
      if (
        q &&
        !(
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q) ||
          d.vibes.some((v) => v.toLowerCase().includes(q))
        )
      ) {
        return false
      }
      return true
    })
  }, [destinations, stateFilter, vibeFilter, searchQuery])

  return (
    <section id="destinations" className="bg-[#F7F6F4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E9641B]">
              Himachal &amp; Uttarakhand
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold tracking-tight text-[#141414] leading-[1.12]">
              Popular Mountain Destinations
            </h2>
            <p className="mt-3 text-[15px] text-[#666666] leading-relaxed">
              From high-altitude cold deserts in Spiti to emerald lakes in Nainital and sacred
              shrines in Garhwal — pick your corner of the Himalayas.
            </p>
          </div>

          {/* State segmented control */}
          <div className="inline-flex rounded-2xl bg-white p-1 border border-[#E8E5E0] self-start lg:self-auto shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
            {STATE_TABS.map((tab) => {
              const active = stateFilter === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStateFilter(tab)}
                  className={`rounded-xl px-4 py-2 text-[13px] font-semibold transition cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#141414] text-white shadow-sm'
                      : 'text-[#5C5C5C] hover:text-[#141414]'
                  }`}
                >
                  {tab === 'Himachal Pradesh' ? 'Himachal' : tab}
                </button>
              )
            })}
          </div>
        </div>

        {/* Vibe filter pills + active search badge */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {VIBE_FILTERS.map((vibe) => {
            const active = vibeFilter === vibe
            return (
              <button
                key={vibe}
                type="button"
                onClick={() => setVibeFilter(vibe)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold border transition cursor-pointer ${
                  active
                    ? 'border-[#E9641B] bg-[#E9641B] text-white'
                    : 'border-[#E2DED8] bg-white text-[#4A4A4A] hover:border-[#E9641B] hover:text-[#E9641B]'
                }`}
              >
                {vibe}
              </button>
            )
          })}

          {searchQuery.trim() && (
            <button
              type="button"
              onClick={onClearSearch}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E8] border border-[#F8C9AD] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#C84E0E] hover:bg-[#FFE5D6] transition cursor-pointer"
            >
              Search: “{searchQuery}” ×
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white border border-[#E8E5E0] px-6 py-16 text-center">
            <Mountain className="mx-auto w-10 h-10 text-[#E9641B]/70" />
            <h3 className="mt-3 text-lg font-bold text-[#141414]">
              No destinations match these filters
            </h3>
            <p className="mt-1 text-sm text-[#666666]">
              Reset your search or choose another state / travel style to see all 12 destinations.
            </p>
            <button
              type="button"
              onClick={() => {
                setStateFilter('All')
                setVibeFilter('All')
                onClearSearch()
              }}
              className="mt-5 rounded-xl bg-[#E9641B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#D35512] transition cursor-pointer"
            >
              Show All Destinations
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((dest) => (
              <article
                key={dest.id}
                onClick={() => onSelectDestination(dest)}
                className="group cursor-pointer rounded-[22px] bg-white p-2.5 border border-[#ECE9E4] shadow-[0_4px_18px_rgba(20,20,20,0.03)] hover:shadow-[0_14px_34px_rgba(20,20,20,0.09)] hover:-translate-y-0.5 transition duration-300 flex flex-col"
              >
                {/* Image with signature notched white bottom-right label */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#E8E5E0]">
                  <img
                    src={dest.image}
                    alt={`${dest.name}, ${dest.state}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-[#141414] shadow-sm">
                    {dest.state === 'Himachal Pradesh' ? 'Himachal' : 'Uttarakhand'}
                  </span>
                  <div className="absolute bottom-0 right-0 notch-tab pl-4 pr-3.5 pt-2 pb-1.5">
                    <span className="text-[12.5px] font-bold text-[#141414] group-hover:text-[#E9641B] transition whitespace-nowrap">
                      {dest.name}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col flex-1 px-2.5 pt-4 pb-2.5">
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[#666666]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#E9641B] shrink-0" />
                      {dest.region}
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#888888]" />
                      {dest.bestSeason}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4A4A4A] line-clamp-2">
                    {dest.summary}
                  </p>

                  <div className="mt-auto pt-4 border-t border-[#F0EDE8] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#888888]">
                        Starting from
                      </p>
                      <p className="text-[17px] font-extrabold text-[#141414]">
                        {formatINR(dest.startingPrice)}
                        <span className="text-[12px] font-medium text-[#777777]"> / person</span>
                      </p>
                    </div>
                    <span className="rounded-xl bg-[#F7F6F4] px-3.5 py-2 text-[12.5px] font-semibold text-[#141414] group-hover:bg-[#E9641B] group-hover:text-white transition">
                      Explore
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
