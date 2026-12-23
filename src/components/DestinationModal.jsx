import { X, MapPin, Mountain, Calendar, Clock, Navigation, Sparkles } from 'lucide-react'
import { formatINR } from '../data/travelData'

export default function DestinationModal({ destination, packages, onClose, onViewPackage, onBookPackage }) {
  if (!destination) return null

  const matchingPackages = packages.filter((p) => p.destinationIds.includes(destination.id))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={destination.name}
        className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto thin-scroll rounded-[26px] bg-white shadow-2xl animate-fade-up"
      >
        {/* Hero image header */}
        <div className="relative h-60 sm:h-72 overflow-hidden bg-[#1D2830]">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#141414] flex items-center justify-center shadow-md hover:bg-[#E9641B] hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-5 right-5 text-white">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E9641B] px-3 py-1 text-[11px] font-bold">
              <MapPin className="w-3 h-3" />
              {destination.state}
            </span>
            <h3 className="mt-2 text-[26px] sm:text-[32px] font-extrabold leading-tight">
              {destination.name}
            </h3>
            <p className="text-[13.5px] text-white/85">{destination.region}</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Mountain, label: 'Altitude', value: destination.altitude },
              { icon: Calendar, label: 'Best Time', value: destination.bestSeason },
              { icon: Clock, label: 'Ideal Stay', value: destination.idealDuration },
              { icon: Navigation, label: 'From Delhi', value: destination.distanceFromDelhi },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl bg-[#F7F6F4] p-3.5 border border-[#ECE9E4]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                  <Icon className="w-3.5 h-3.5 text-[#E9641B]" />
                  {label}
                </div>
                <p className="mt-1 text-[13.5px] font-bold text-[#141414]">{value}</p>
              </div>
            ))}
          </div>

          <p className="text-[14.5px] leading-relaxed text-[#444444]">{destination.description}</p>

          {/* Highlights */}
          <div>
            <h4 className="flex items-center gap-1.5 text-[14px] font-extrabold uppercase tracking-wider text-[#141414]">
              <Sparkles className="w-4 h-4 text-[#E9641B]" />
              Signature Experiences
            </h4>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {destination.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-[#FFF7F2] border border-[#F9DFCF] px-3.5 py-2.5 text-[13px] font-medium text-[#2E2E2E]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E9641B] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Related tour packages */}
          <div className="pt-2 border-t border-[#ECE9E4]">
            <h4 className="text-[16px] font-extrabold text-[#141414]">
              Available Tour Packages ({matchingPackages.length})
            </h4>
            <div className="mt-3 space-y-3">
              {matchingPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#E8E5E0] p-4 hover:border-[#E9641B]/50 transition"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11.5px] font-semibold text-[#E9641B]">
                      <span>{pkg.duration}</span>
                      <span>·</span>
                      <span>{pkg.category}</span>
                    </div>
                    <p className="text-[15.5px] font-bold text-[#141414]">{pkg.title}</p>
                    <p className="text-[12.5px] text-[#666666]">
                      Starting {formatINR(pkg.price)} / person · Ex-{pkg.pickup[0]}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onViewPackage(pkg)}
                      className="rounded-xl border border-[#DDD8D0] px-3.5 py-2 text-[12.5px] font-semibold text-[#141414] hover:border-[#141414] transition cursor-pointer"
                    >
                      Itinerary
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookPackage(pkg)}
                      className="rounded-xl bg-[#E9641B] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#D35512] transition cursor-pointer"
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
