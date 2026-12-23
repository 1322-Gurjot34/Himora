import { X, CalendarCheck2, Trash2, MapPin, Calendar } from 'lucide-react'
import { formatINR } from '../data/travelData'

export default function MyBookingsDrawer({ open, bookings, onClose, onRemoveBooking, onStartBooking }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="My reservations"
        className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#ECE9E4]">
          <div className="flex items-center gap-2.5">
            <CalendarCheck2 className="w-5 h-5 text-[#E9641B]" />
            <h3 className="text-[18px] font-extrabold text-[#141414]">
              My Bookings ({bookings.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bookings drawer"
            className="w-9 h-9 rounded-full bg-[#F7F6F4] flex items-center justify-center text-[#141414] hover:bg-[#E9641B] hover:text-white transition cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto thin-scroll p-5 space-y-4">
          {bookings.length === 0 ? (
            <div className="py-16 text-center px-4">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FFF1E8] flex items-center justify-center text-[#E9641B]">
                <CalendarCheck2 className="w-7 h-7" />
              </div>
              <h4 className="mt-4 text-[17px] font-bold text-[#141414]">No trips reserved yet</h4>
              <p className="mt-1.5 text-[13.5px] text-[#666666]">
                Explore our Himachal and Uttarakhand packages to reserve your next mountain escape.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onStartBooking()
                }}
                className="mt-5 rounded-xl bg-[#E9641B] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#D35512] transition cursor-pointer"
              >
                Browse Packages
              </button>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl border border-[#E8E5E0] overflow-hidden bg-[#FAF9F7]"
              >
                <div className="flex gap-3.5 p-3.5 bg-white">
                  <img
                    src={b.packageImage}
                    alt={b.packageTitle}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[11px] font-bold text-[#E9641B]">{b.id}</p>
                      <button
                        type="button"
                        onClick={() => onRemoveBooking(b.id)}
                        title="Cancel demo reservation"
                        className="text-[#999999] hover:text-[#B91C1C] transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h4 className="text-[14.5px] font-extrabold text-[#141414] leading-snug">
                      {b.packageTitle}
                    </h4>
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-[#666666]">
                      <Calendar className="w-3.5 h-3.5" />
                      {b.travelDate}
                    </p>
                    <p className="flex items-center gap-1 text-[12px] text-[#666666]">
                      <MapPin className="w-3.5 h-3.5" />
                      Ex-{b.pickup} · {b.adults}A{b.children > 0 ? ` ${b.children}C` : ''} ·{' '}
                      {b.tierLabel}
                    </p>
                  </div>
                </div>
                <div className="px-4 py-2.5 flex items-center justify-between text-[12.5px] border-t border-[#ECE9E4]">
                  <span className="font-bold text-[#147A4E]">{b.status}</span>
                  <span className="font-extrabold text-[#141414]">
                    {formatINR(b.totalAmount)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  )
}
