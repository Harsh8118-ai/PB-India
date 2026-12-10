'use server'

export type EnquiryState = { status: 'idle' | 'success' | 'error'; message?: string; errors?: Record<string, string> }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+\d][\d\s-]{7,16}$/

function field(form: FormData, name: string, max = 120) {
  const value = form.get(name)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const type = field(form, 'type') === 'purchase' ? 'purchase' : 'rental'
  const errors: Record<string, string> = {}

  const name = field(form, 'name')
  const email = field(form, 'email')
  const phone = field(form, 'phone', 20)
  const booth = field(form, 'booth')

  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL.test(email)) errors.email = 'Please enter a valid email address.'
  if (!PHONE.test(phone)) errors.phone = 'Please enter a valid phone number.'
  if (!booth) errors.booth = type === 'rental' ? 'Please choose a preferred booth.' : 'Please choose a product.'

  if (type === 'rental') {
    const date = field(form, 'date', 10)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = 'Please choose your event date.'
    if (field(form, 'location').length < 2) errors.location = 'Please enter the event location.'
  } else if (field(form, 'city').length < 2) {
    errors.city = 'Please enter your city.'
  }

  if (Object.keys(errors).length) return { status: 'error', errors, message: 'Please check the highlighted fields.' }

  return {
    status: 'success',
    message: type === 'rental' ? 'Thank you — your rental enquiry has been received.' : 'Thank you — your purchase enquiry has been received.',
  }
}
