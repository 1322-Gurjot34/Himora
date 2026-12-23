import { useState } from 'react'
import { Snowflake, Sun, CloudRain, Wind, Thermometer, ArrowRight } from 'lucide-react'
import { SEASONS } from '../data/travelData'

const SEASON_ICONS = {
  winter: Snowflake,
  spring: Sun,
  monsoon: CloudRain,
  autumn: Wind,
}

export default function SeasonsSection({ destinations, onSelectDestination }) {
  const [activeId, setActiveId] = useState('winter')
  const current = SEASONS.find((s) => s.id === activeId) || SEASONS[0]
  const cards = current.highlightDestIds
    .map((id) => destinations.find((d) => d.id === id))
    .filter(Boolean)

  return (
    <section id="seasons" className="bg-[#F7F6F4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E9641B]">
              When To Visit
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold tracking-tight text-[#141414] leading-[1.12]">
              Every Season Has Its Peak
            </h2>
          </div>

          {/* Season selector pills */}
          <div className="flex flex-wrap gap-2">
            {SEASONS.map((s) => {
              const Icon = SEASON_ICONS[s.id]
              const active = s.id === activeId
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#E9641B] text-white shadow-sm'
                      : 'bg-white text-[#4A4A4A] border border-[#E5E1DB] hover:border-[#E9641B] hover:text-[#E9641B]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{s.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Season editorial summary */}
          <div className="lg:col-span-5 rounded-[24px] bg-[#141414] text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#FFAE80]">
                <span>{current.months}</span>
                <span>·</span>
                <Thermometer className="w-3.5 h-3.5" />
                <span>{current.temp}</span>
              </div>
              <h3 className="mt-5 text-[28px] sm:text-[32px] font-extrabold leading-tight">
                {current.name}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/80">{current.tagline}</p>

              <div className="mt-7">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-white/55">
                  Top Recommended Spots
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.bestFor.map((place) => (
                    <span
                      key={place}
                      className="rounded-lg bg-white/10 px-3 py-1.5 text-[12.5px] font-medium text-white/95"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="#tours"
              className="mt-8 inline-flex items-center gap-2 self-start rounded-xl bg-[#E9641B] px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-[#D35512] transition"
            >
              Browse {current.name} Packages
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* 3 visual destination cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {cards.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest)}
                className="group relative min-h-[240px] sm:min-h-[340px] overflow-hidden rounded-[22px] bg-[#222] text-left cursor-pointer"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#141414]">
                  {dest.altitude}
                </div>
                <div className="absolute bottom-0 right-0 notch-tab pl-4 pr-3.5 pt-2 pb-1.5">
                  <span className="text-[12.5px] font-bold text-[#141414] group-hover:text-[#E9641B] transition whitespace-nowrap">
                    {dest.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
