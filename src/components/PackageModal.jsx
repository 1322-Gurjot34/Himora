import { useState } from 'react'
import { X, Star, Clock, MapPin, CheckCircle2, XCircle, ChevronDown } from 'lucide-react'
import { ROOM_TIERS, formatINR } from '../data/travelData'

export default function PackageModal({ pkg, onClose, onReserve }) {
  const [tierId, setTierId] = useState('deluxe')
  const [pickup, setPickup] = useState(pkg?.pickup?.[0] || '')
  const [openDay, setOpenDay] = useState(1)

  if (!pkg) return null

  const tier = ROOM_TIERS.find((t) => t.id === tierId) || ROOM_TIERS[0]
  const effectivePrice = pkg.price + tier.surcharge

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={pkg.title}
        className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col rounded-[26px] bg-white shadow-2xl overflow-hidden animate-fade-up"
      >
        {/* Scrollable body */}
        <div className="overflow-y-auto thin-scroll flex-1">
          <div className="relative h-56 sm:h-64 overflow-hidden bg-[#1D2830]">
            <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close itinerary modal"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#141414] flex items-center justify-center shadow-md hover:bg-[#E9641B] hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-5 left-5 right-5 text-white">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-bold">
                <span className="rounded-full bg-[#E9641B] px-3 py-1">{pkg.badge}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-1">
                  <Clock className="w-3 h-3" />
                  {pkg.duration}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-1">
                  <Star className="w-3 h-3 fill-[#FBBF24] text-[#FBBF24]" />
                  {pkg.rating} ({pkg.reviews})
                </span>
              </div>
              <h3 className="mt-2.5 text-[24px] sm:text-[30px] font-extrabold leading-tight">
                {pkg.title}
              </h3>
              <p className="text-[13.5px] text-white/85">{pkg.subtitle}</p>
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-7">
            {/* Tier & Pickup customization */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-8">
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#777777]">
                  Choose Stay Category
                </p>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {ROOM_TIERS.map((t) => {
                    const active = t.id === tierId
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTierId(t.id)}
                        className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                          active
                            ? 'border-[#E9641B] bg-[#FFF5EE]'
                            : 'border-[#E8E5E0] bg-white hover:border-[#CFCAC2]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[13.5px] font-bold text-[#141414]">{t.label}</span>
                          {t.surcharge > 0 && (
                            <span className="text-[11px] font-semibold text-[#E9641B]">
                              +{formatINR(t.surcharge)}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[11.5px] text-[#666666] leading-snug">{t.note}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="md:col-span-4">
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#777777]">
                  Pickup Hub
                </p>
                <div className="mt-2.5 flex items-center gap-2 rounded-2xl border border-[#E8E5E0] bg-[#F7F6F4] px-3.5 py-2.5">
                  <MapPin className="w-4 h-4 text-[#E9641B] shrink-0" />
                  <select
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    aria-label="Select pickup hub"
                    className="w-full bg-transparent text-[13.5px] font-semibold text-[#141414] focus:outline-none cursor-pointer"
                  >
                    {pkg.pickup.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="mt-2 text-[11.5px] text-[#666666]">{pkg.batchTag}</p>
              </div>
            </div>

            {/* Day-by-day itinerary */}
            <div>
              <h4 className="text-[16px] font-extrabold text-[#141414]">Day-by-Day Itinerary</h4>
              <div className="mt-3 space-y-2.5">
                {pkg.itinerary.map((step) => {
                  const isOpen = openDay === step.day
                  return (
                    <div
                      key={step.day}
                      className="rounded-2xl border border-[#E8E5E0] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDay(isOpen ? 0 : step.day)}
                        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-[#FAF9F7] hover:bg-[#F3F0EC] transition text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center justify-center rounded-lg bg-[#E9641B] text-white text-[11px] font-bold px-2.5 py-1 shrink-0">
                            Day {step.day}
                          </span>
                          <span className="text-[14px] font-bold text-[#141414]">{step.title}</span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#666666] shrink-0 transition ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3.5 text-[13.5px] leading-relaxed text-[#4D4D4D] bg-white border-t border-[#F0EDE8]">
                          {step.desc}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Inclusions / Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#ECE9E4]">
              <div>
                <h4 className="text-[14px] font-extrabold text-[#141414]">Included</h4>
                <ul className="mt-3 space-y-2">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-[#3F3F3F]">
                      <CheckCircle2 className="w-4 h-4 text-[#1F8A5B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-extrabold text-[#141414]">Not Included</h4>
                <ul className="mt-3 space-y-2">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-[#666666]">
                      <XCircle className="w-4 h-4 text-[#B94A48] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky reservation footer */}
        <div className="border-t border-[#E8E5E0] bg-white px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[11.5px] font-medium text-[#777777]">
              {tier.label} Stay · Ex-{pickup || pkg.pickup[0]}
            </p>
            <p className="text-[22px] font-extrabold text-[#141414] leading-tight">
              {formatINR(effectivePrice)}
              <span className="text-[12.5px] font-medium text-[#666666]"> / person + 5% GST</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onReserve(pkg, { tierId, pickup: pickup || pkg.pickup[0] })}
            className="rounded-xl bg-[#E9641B] px-7 py-3.5 text-[14px] font-bold text-white hover:bg-[#D35512] transition cursor-pointer"
          >
            Continue to Reserve
          </button>
        </div>
      </div>
    </div>
  )
}
