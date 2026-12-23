import { useMemo, useRef, useState } from 'react'
import { Search, MapPin, ArrowUpRight } from 'lucide-react'
import { HERO_IMAGE, STATS } from '../data/travelData'
import { HeroNavbar } from './Navbar'

export default function Hero({
  destinations,
  packages,
  bookingCount,
  onOpenBookings,
  onSelectDestination,
  onSearchSubmit,
  onExploreClick,
}) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const wrapperRef = useRef(null)

  const heroCards = useMemo(
    () => destinations.filter((d) => d.featuredInHero).slice(0, 2),
    [destinations],
  )

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return destinations.slice(0, 4)
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.vibes.some((v) => v.toLowerCase().includes(q)),
      )
      .slice(0, 5)
  }, [query, destinations])

  const matchingPkgCount = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return packages.length
    return packages.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    ).length
  }, [query, packages])

  const handleSubmit = (e) => {
    e.preventDefault()
    setFocused(false)
    onSearchSubmit(query.trim())
  }

  return (
    <section id="home" className="bg-white">
      <div className="mx-auto max-w-[1400px] p-2.5 sm:p-4 lg:p-5">
        {/* Main rounded hero card echoing Wonderly composition */}
        <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#1D2830] min-h-[540px] sm:min-h-[600px] lg:min-h-[670px] flex flex-col justify-between">
          {/* Background image */}
          <img
            src={HERO_IMAGE}
            alt="Golden sunset over the Himachal Pradesh Himalayas"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Balanced gradient overlay for crisp text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#171B22]/45 via-[#1A1614]/20 to-[#11181F]/55" />

          {/* Overlay Navbar */}
          <HeroNavbar
            bookingCount={bookingCount}
            onOpenBookings={onOpenBookings}
            onExploreClick={onExploreClick}
          />

          {/* Center headline + search */}
          <div className="relative z-20 mx-auto w-full max-w-3xl px-5 sm:px-8 pt-10 pb-8 sm:pt-12 sm:pb-12 lg:pb-32 text-center">
            <h1 className="text-[32px] sm:text-[48px] lg:text-[60px] font-extrabold tracking-[-0.02em] leading-[1.06] text-white uppercase drop-shadow-[0_4px_20px_rgba(0,0,0,0.28)]">
              Explore the Himalayas
            </h1>
            <p className="mx-auto mt-3.5 max-w-xl text-[14px] sm:text-[15.5px] leading-relaxed font-medium text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
              Explore stunning Himachal &amp; Uttarakhand destinations that transform every
              mountain journey into unforgettable memories you will cherish forever.
            </p>

            {/* Iconic search bar */}
            <div ref={wrapperRef} className="relative mx-auto mt-7 max-w-[540px]">
              <form
                onSubmit={handleSubmit}
                className="flex items-center rounded-2xl bg-white p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.22)] ring-1 ring-white/40"
              >
                <div className="flex flex-1 items-center gap-2.5 pl-3.5 pr-2">
                  <Search className="w-4 h-4 text-[#7A7A7A] shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setTimeout(() => setFocused(false), 160)}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search destinations (Manali, Spiti, Rishikesh)..."
                    className="w-full bg-transparent py-2 text-[13.5px] sm:text-[14px] text-[#141414] placeholder:text-[#848484] focus:outline-none"
                    aria-label="Search destinations"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-[#E9641B] px-5 sm:px-7 py-2.5 sm:py-3 text-[13.5px] font-semibold text-white hover:bg-[#D35512] transition cursor-pointer"
                >
                  Search
                </button>
              </form>

              {/* Autocomplete dropdown */}
              {focused && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-2xl bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-[#ECE9E4] text-left animate-fade-up">
                  <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8A8A8A]">
                    <span>{query.trim() ? 'Matching destinations' : 'Popular escapes'}</span>
                    <span>{matchingPkgCount} tours</span>
                  </div>
                  {suggestions.length === 0 ? (
                    <div className="px-3 py-4 text-center text-sm text-[#666666]">
                      No destination found for “{query}”. Try Spiti, Manali, Nainital, or Kedarnath.
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      {suggestions.map((dest) => (
                        <button
                          key={dest.id}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault()
                            setFocused(false)
                            onSelectDestination(dest)
                          }}
                          className="w-full flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#FFF5EE] transition text-left cursor-pointer"
                        >
                          <img
                            src={dest.image}
                            alt={dest.name}
                            className="w-11 h-9 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[13.5px] font-semibold text-[#141414] truncate">
                              {dest.name}
                            </p>
                            <p className="flex items-center gap-1 text-[11.5px] text-[#666666] truncate">
                              <MapPin className="w-3 h-3 text-[#E9641B] shrink-0" />
                              {dest.state} · {dest.bestSeason}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#999999] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile & Tablet featured cards below search */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 px-4 pb-4 lg:hidden">
            {heroCards.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest)}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#1a2228] text-left cursor-pointer"
              >
                <img
                  src={dest.image}
                  alt={dest.shortLabel}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 right-0 notch-tab pl-4 pr-4 pt-2 pb-1.5 shadow-sm">
                  <span className="text-[12.5px] font-bold text-[#141414] whitespace-nowrap">
                    {dest.shortLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Desktop signature white bottom-right cutout with 2 cards */}
          <div className="hidden lg:block absolute bottom-0 right-0 z-20 bg-white rounded-tl-[26px] pt-3 pl-3">
            {/* Concave corner connectors for seamless Wonderly cutout look */}
            <span className="hero-cutout-corner-top" aria-hidden="true" />
            <span className="hero-cutout-corner-left" aria-hidden="true" />

            <div className="flex gap-3">
              {heroCards.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => onSelectDestination(dest)}
                  className="group relative w-[250px] xl:w-[295px] h-[170px] xl:h-[192px] overflow-hidden rounded-[18px] bg-[#1a2228] text-left cursor-pointer"
                >
                  <img
                    src={dest.image}
                    alt={dest.shortLabel}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  <div className="absolute bottom-0 right-0 notch-tab px-5 pt-2.5 pb-1.5">
                    <span className="text-[13px] font-bold text-[#141414] group-hover:text-[#E9641B] transition whitespace-nowrap">
                      {dest.shortLabel}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats strip directly beneath hero (matching Wonderly) */}
        <div className="mx-auto max-w-6xl py-9 sm:py-11 lg:py-12 px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold tracking-tight text-[#141414]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[13px] sm:text-[14px] font-medium text-[#666666]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
