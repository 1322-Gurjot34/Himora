import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null

function formatDbError(error, fallback) {
  if (!error) return fallback
  if (error.code === '23514') {
    const msg = error.message || ''
    if (msg.includes('phone')) return 'Please enter a valid mobile number (at least 6 characters, e.g., +91 98765 43210).'
    if (msg.includes('email')) return 'Please enter a valid email address.'
    if (msg.includes('name')) return 'Please enter your full name.'
    return 'Please double-check the highlighted form details and try again.'
  }
  if (error.code === '22P02') {
    return 'One of the fields has an invalid value. Please check your date and numbers.'
  }
  if (error.code === '42501') {
    return 'Unable to save right now due to a database permission issue. Please try again.'
  }
  return error.message || fallback
}

/**
 * Saves a custom trip inquiry from ContactSection into public.trip_inquiries.
 * Does not call .select() because anon intentionally has INSERT-only RLS access.
 */
export async function saveTripInquiry(form) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check .env.local variables.')
  }

  const travelers = Number.parseInt(form.travelers, 10)
  const payload = {
    full_name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim() || null,
    preferred_region: form.region,
    travelers_count: Number.isFinite(travelers) && travelers > 0 ? Math.min(travelers, 100) : 2,
    tentative_month: form.month.trim() || null,
    notes: form.notes.trim() || null,
    source: 'contact_form',
    status: 'new',
  }

  const { error } = await supabase.from('trip_inquiries').insert(payload)
  if (error) {
    throw new Error(formatDbError(error, 'Could not submit your inquiry right now. Please try again.'))
  }
  return payload
}

/**
 * Saves a tour booking/reservation from BookingModal into public.tour_bookings.
 * Does not call .select() because anon intentionally has INSERT-only RLS access.
 */
export async function saveTourBooking(record) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check .env.local variables.')
  }

  const dbStatus = record.paymentMode === 'token' ? 'reserved_token' : 'confirmed_paid'

  const payload = {
    booking_code: record.id,
    package_id: record.packageId,
    package_title: record.packageTitle,
    duration: record.duration,
    state: record.state,
    travel_date: record.travelDate,
    pickup_hub: record.pickup,
    stay_tier: record.tierLabel,
    adults: record.adults,
    children: record.children,
    add_ons: record.addOns || [],
    lead_name: record.guest.name.trim(),
    lead_email: record.guest.email.trim(),
    lead_phone: record.guest.phone.trim(),
    home_city: record.guest.city.trim() || null,
    special_requests: record.guest.notes.trim() || null,
    payment_mode: record.paymentMode,
    base_total: record.pricing.baseTotal,
    add_on_total: record.pricing.addOnTotal,
    group_discount: record.pricing.groupDiscount,
    gst_amount: record.pricing.gst,
    total_amount: record.pricing.grandTotal,
    amount_due_now: record.pricing.dueNow,
    status: dbStatus,
  }

  const { error } = await supabase.from('tour_bookings').insert(payload)
  if (error) {
    throw new Error(formatDbError(error, 'Could not save your reservation. Please try again.'))
  }
  return payload
}

/**
 * Saves an email subscription from Footer into public.newsletter_subscribers.
 * Handles duplicate email (23505) gracefully.
 */
export async function saveNewsletterSubscriber(email) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check .env.local variables.')
  }

  const cleanEmail = email.trim().toLowerCase()
  const { error } = await supabase.from('newsletter_subscribers').insert({
    email: cleanEmail,
    source: 'footer',
    is_active: true,
  })

  if (error) {
    if (error.code === '23505') {
      return { email: cleanEmail, alreadySubscribed: true }
    }
    throw new Error(formatDbError(error, 'Could not subscribe right now. Please try again.'))
  }

  return { email: cleanEmail, alreadySubscribed: false }
}
