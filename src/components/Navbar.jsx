import { useEffect, useState } from 'react'
import { Menu, X, CalendarCheck2 } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Tours', href: '#tours' },
  { label: 'Seasons', href: '#seasons' },
  { label: 'Contact', href: '#contact' },
]

export function HeroNavbar({ bookingCount, onOpenBookings, onExploreClick }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="relative z-30 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-6 lg:px-10 lg:pt-7">
        <a
          href="#home"
          className="font-script text-[28px] sm:text-[32px] leading-none text-white drop-shadow-sm hover:opacity-90 transition"
          aria-label="Himora home"
        >
          Himora
        </a>

        <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-white/95 hover:text-white transition drop-shadow-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {bookingCount > 0 && (
            <button
              type="button"
              onClick={onOpenBookings}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-2.5 text-[13px] font-semibold text-white hover:bg-white/25 transition cursor-pointer"
              aria-label="Open my bookings"
            >
              <CalendarCheck2 className="w-4 h-4" />
              <span>Bookings ({bookingCount})</span>
            </button>
          )}
          <button
            type="button"
            onClick={onExploreClick}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-white px-6 py-2.5 text-[13.5px] font-semibold text-[#141414] shadow-sm hover:bg-[#FFF5EE] hover:text-[#E9641B] transition cursor-pointer"
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25 transition cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile slide-over menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white p-6 shadow-2xl animate-slide-in-right flex flex-col">
            <div className="flex items-center justify-between pb-5 border-b border-[#ECE9E4]">
              <span className="font-script text-3xl text-[#141414]">Himora</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-full bg-[#F7F6F4] flex items-center justify-center text-[#141414]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-semibold text-[#141414] hover:bg-[#FFF1E8] hover:text-[#E9641B] transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto space-y-2.5 pt-5 border-t border-[#ECE9E4]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenBookings()
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8E5E0] bg-[#F7F6F4] px-4 py-3 text-sm font-semibold text-[#141414]"
              >
                <CalendarCheck2 className="w-4 h-4 text-[#E9641B]" />
                My Bookings {bookingCount > 0 ? `(${bookingCount})` : ''}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onExploreClick()
                }}
                className="w-full rounded-xl bg-[#E9641B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#D35512] transition"
              >
                Explore Packages
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function StickyNavbar({ bookingCount, onOpenBookings, onBookNow }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed top-3 left-0 right-0 z-40 px-3 sm:px-5 pointer-events-none">
      <div className="mx-auto max-w-[1320px] pointer-events-auto flex items-center justify-between rounded-2xl bg-white/95 backdrop-blur-md border border-[#E8E5E0] shadow-[0_8px_30px_rgba(20,20,20,0.08)] px-4 sm:px-6 py-2.5 animate-fade-up">
        <a href="#home" className="font-script text-[26px] leading-none text-[#141414]">
          Himora
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Sticky navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#525252] hover:text-[#E9641B] transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenBookings}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E5E0] px-3 py-2 text-[12.5px] sm:text-[13px] font-semibold text-[#141414] hover:border-[#E9641B] hover:text-[#E9641B] transition cursor-pointer"
          >
            <CalendarCheck2 className="w-4 h-4 text-[#E9641B]" />
            <span className="hidden sm:inline">Bookings</span>
            {bookingCount > 0 && (
              <span className="inline-flex items-center justify-center rounded-full bg-[#E9641B] text-white text-[11px] min-w-[18px] h-[18px] px-1">
                {bookingCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onBookNow}
            className="rounded-xl bg-[#E9641B] px-4 py-2 text-[12.5px] sm:text-[13px] font-semibold text-white hover:bg-[#D35512] transition cursor-pointer"
          >
            Book Trip
          </button>
        </div>
      </div>
    </div>
  )
}
