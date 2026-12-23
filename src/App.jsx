import { useEffect, useState } from 'react'
import { DESTINATIONS, PACKAGES } from './data/travelData'
import Hero from './components/Hero'
import { StickyNavbar } from './components/Navbar'
import DestinationsSection from './components/DestinationsSection'
import ToursSection from './components/ToursSection'
import SeasonsSection from './components/SeasonsSection'
import WhyChooseUs from './components/WhyChooseUs'
import TestimonialsSection from './components/TestimonialsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import DestinationModal from './components/DestinationModal'
import PackageModal from './components/PackageModal'
import BookingModal from './components/BookingModal'
import MyBookingsDrawer from './components/MyBookingsDrawer'
import Toast from './components/Toast'

const STORAGE_KEY = 'himora_demo_bookings_v1'

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [externalStateFilter, setExternalStateFilter] = useState(null)

  const [selectedDestination, setSelectedDestination] = useState(null)
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingPreset, setBookingPreset] = useState({ pkg: null, options: null })
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false)
  const [toast, setToast] = useState('')

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [bookings])

  // Escape key closes active overlay
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedDestination(null)
        setSelectedPackage(null)
        setBookingOpen(false)
        setBookingsDrawerOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const notify = (msg) => {
    setToast(msg)
    window.clearTimeout(window.__himoraToastTimer)
    window.__himoraToastTimer = window.setTimeout(() => setToast(''), 4200)
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSearchSubmit = (q) => {
    setSearchQuery(q)
    scrollToSection('destinations')
  }

  const handleBookPackage = (pkg, options = null) => {
    setSelectedDestination(null)
    setSelectedPackage(null)
    setBookingPreset({ pkg, options })
    setBookingOpen(true)
  }

  const handleViewPackageFromDest = (pkg) => {
    setSelectedDestination(null)
    setSelectedPackage(pkg)
  }

  const handleConfirmBooking = (record) => {
    setBookings((prev) => [record, ...prev])
    notify(`Reservation ${record.id} confirmed! View anytime in My Bookings.`)
  }

  const handleRemoveBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id))
    notify(`Demo reservation ${id} removed.`)
  }

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <StickyNavbar
        bookingCount={bookings.length}
        onOpenBookings={() => setBookingsDrawerOpen(true)}
        onBookNow={() => handleBookPackage(PACKAGES[0])}
      />

      <main>
        <Hero
          destinations={DESTINATIONS}
          packages={PACKAGES}
          bookingCount={bookings.length}
          onOpenBookings={() => setBookingsDrawerOpen(true)}
          onSelectDestination={setSelectedDestination}
          onSearchSubmit={handleSearchSubmit}
          onExploreClick={() => scrollToSection('tours')}
        />

        <DestinationsSection
          destinations={DESTINATIONS}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onSelectDestination={setSelectedDestination}
        />

        <ToursSection
          packages={PACKAGES}
          externalStateFilter={externalStateFilter}
          onClearExternalState={() => setExternalStateFilter(null)}
          onViewPackage={setSelectedPackage}
          onBookPackage={handleBookPackage}
        />

        <SeasonsSection
          destinations={DESTINATIONS}
          onSelectDestination={setSelectedDestination}
        />

        <WhyChooseUs onOpenCustomTrip={() => scrollToSection('contact')} />

        <TestimonialsSection />

        <ContactSection onNotify={notify} />
      </main>

      <Footer
        onFilterState={(st) => setExternalStateFilter(st)}
        onNotify={notify}
      />

      {/* Interactive Modals & Drawers */}
      <DestinationModal
        destination={selectedDestination}
        packages={PACKAGES}
        onClose={() => setSelectedDestination(null)}
        onViewPackage={handleViewPackageFromDest}
        onBookPackage={handleBookPackage}
      />

      {selectedPackage && (
        <PackageModal
          pkg={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onReserve={handleBookPackage}
        />
      )}

      {bookingOpen && (
        <BookingModal
          isOpen={bookingOpen}
          packages={PACKAGES}
          initialPackage={bookingPreset.pkg}
          initialOptions={bookingPreset.options}
          onClose={() => setBookingOpen(false)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      <MyBookingsDrawer
        open={bookingsDrawerOpen}
        bookings={bookings}
        onClose={() => setBookingsDrawerOpen(false)}
        onRemoveBooking={handleRemoveBooking}
        onStartBooking={() => scrollToSection('tours')}
      />

      <Toast message={toast} onDismiss={() => setToast('')} />
    </div>
  )
}
