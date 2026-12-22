'use client'

import { useId, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { trackEvent } from '@/lib/track'
import { buildEnquiryMessage } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

export interface Option {
  value: string
  label: string
}

interface Props {
  /** Digits-only WhatsApp number with country code, or null while unconfigured. */
  whatsappNumber: string | null
  booths: Option[]
  cities: Option[]
}

type EnquiryType = 'rent' | 'purchase'
type Status = 'idle' | 'opened' | 'unavailable'

const EVENT_TYPES = ['Wedding or reception', 'Corporate event', 'Brand activation or launch', 'Birthday or private celebration', 'Exhibition or trade show', 'Hotel or hospitality event', 'Other']
const PURCHASE_USES = ['Start a photo booth rental business', 'Add to an existing business', 'Use at my own venue or organisation', 'Just exploring']

const inputClass =
  'w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-olive-deep aria-[invalid=true]:border-destructive'

function normaliseType(value: string | null): EnquiryType {
  return value === 'purchase' || value === 'buy' ? 'purchase' : 'rent'
}

export function EnquiryForm({ whatsappNumber, booths, cities }: Props) {
  const params = useSearchParams()
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)

  const [type, setType] = useState<EnquiryType>(normaliseType(params.get('type')))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [composed, setComposed] = useState('')
  const [copied, setCopied] = useState(false)

  const presetBooth = booths.some((b) => b.value === params.get('booth')) ? (params.get('booth') as string) : ''
  const presetCity = cities.some((c) => c.value === params.get('city')) ? (params.get('city') as string) : ''

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()

    const next: Record<string, string> = {}
    const name = get('name')
    const phone = get('phone')
    const message = get('message')
    if (name.length < 2) next.name = 'Please enter your name.'
    if (name.length > 80) next.name = 'Please keep your name under 80 characters.'
    if (phone && !/^[+()\d\s-]{7,20}$/.test(phone)) next.phone = 'Please enter a valid phone number, or leave this blank.'
    if (message.length > 600) next.message = 'Please keep your message under 600 characters.'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    const booth = booths.find((b) => b.value === get('booth'))
    const city = cities.find((c) => c.value === get('city'))
    // Same builder as the direct CTAs, so the opening line always reads "<Booth> rental/purchase in <City>".
    const opening = buildEnquiryMessage({ intent: type, product: booth?.label, city: city?.label })
    const lines = [
      opening,
      `Name: ${name}`,
      type === 'rent' ? `Event type: ${get('eventType') || 'Not specified'}` : `Intended use: ${get('use') || 'Not specified'}`,
      ...(!city && get('city') === 'other' ? ['City: Other'] : []),
      ...(type === 'rent' && get('eventDate') ? [`Event date: ${get('eventDate')}`] : []),
      ...(phone ? [`Phone: ${phone}`] : []),
      ...(message ? [`Message: ${message}`] : []),
    ]
    const text = lines.join('\n')
    setComposed(text)
    trackEvent('enquiry_submit', { enquiry_type: type, booth: get('booth') || 'unspecified', city: get('city') || 'unspecified' })

    if (whatsappNumber) {
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
      setStatus('opened')
    } else {
      setStatus('unavailable')
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(composed)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const err = (field: string) => (errors[field] ? `${uid}-${field}-err` : undefined)

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-6" aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className="sr-only">
        Enquiry form
      </h2>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-sm font-medium">I want to</legend>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              ['rent', 'Rent a photo booth'],
              ['purchase', 'Buy a photo booth'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={cn(
                'flex min-h-12 cursor-pointer items-center justify-center rounded-lg border px-4 py-3 text-center text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive-deep',
                type === value ? 'border-foreground bg-foreground text-background' : 'border-input bg-card hover:border-foreground',
              )}
            >
              <input type="radio" name="type" value={value} checked={type === value} onChange={() => setType(value)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-name`} className="text-sm font-medium">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input id={`${uid}-name`} name="name" type="text" autoComplete="name" required aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={err('name')} className={inputClass} />
          {errors.name && (
            <p id={err('name')} role="alert" className="text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-phone`} className="text-sm font-medium">
            Phone number <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={err('phone')} className={inputClass} />
          {errors.phone && (
            <p id={err('phone')} role="alert" className="text-xs text-destructive">
              {errors.phone}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-booth`} className="text-sm font-medium">
            Preferred booth
          </label>
          <select id={`${uid}-booth`} name="booth" defaultValue={presetBooth} className={inputClass}>
            <option value="">Not sure yet</option>
            {booths.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-city`} className="text-sm font-medium">
            City
          </label>
          <select id={`${uid}-city`} name="city" defaultValue={presetCity} className={inputClass}>
            <option value="">Select a city</option>
            {cities.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
            <option value="other">Other city</option>
          </select>
        </div>

        {type === 'rent' ? (
          <>
            <div className="flex flex-col gap-2">
              <label htmlFor={`${uid}-eventType`} className="text-sm font-medium">
                Event type
              </label>
              <select id={`${uid}-eventType`} name="eventType" defaultValue="" className={inputClass}>
                <option value="">Select an event type</option>
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={`${uid}-eventDate`} className="text-sm font-medium">
                Event date <span className="font-normal text-muted-foreground">(if known)</span>
              </label>
              <input id={`${uid}-eventDate`} name="eventDate" type="date" className={inputClass} />
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor={`${uid}-use`} className="text-sm font-medium">
              Intended use
            </label>
            <select id={`${uid}-use`} name="use" defaultValue="" className={inputClass}>
              <option value="">Select an option</option>
              {PURCHASE_USES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-message`} className="text-sm font-medium">
          Anything else we should know? <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea id={`${uid}-message`} name="message" rows={4} maxLength={650} aria-invalid={Boolean(errors.message)} aria-describedby={err('message')} className={cn(inputClass, 'resize-y')} />
        {errors.message && (
          <p id={err('message')} role="alert" className="text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <button type="submit" className="inline-flex min-h-12 items-center justify-center bg-foreground px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-olive-deep">
          {whatsappNumber ? 'Continue on WhatsApp' : 'Prepare my enquiry'}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          This form does not store your details. {whatsappNumber ? 'It prepares a message and opens WhatsApp; nothing is sent until you press send there.' : 'It prepares a message you can copy.'}
        </p>
      </div>

      <div aria-live="polite">
        {status === 'opened' && (
          <p className="rounded-lg bg-olive-soft p-5 text-sm leading-relaxed">WhatsApp should have opened with your message ready. Press send in WhatsApp to deliver your enquiry. If nothing opened, check that your browser allowed the new tab.</p>
        )}
        {status === 'unavailable' && (
          <div className="flex flex-col gap-4 rounded-lg bg-olive-soft p-5 text-sm leading-relaxed">
            <p>Our WhatsApp line is not connected yet, so we cannot receive this enquiry directly. Your enquiry text is ready below; please copy it and check back soon.</p>
            <textarea readOnly value={composed} rows={7} aria-label="Your prepared enquiry" className={cn(inputClass, 'bg-background')} />
            <button type="button" onClick={copy} className="self-start border border-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-foreground hover:text-background">
              {copied ? 'Copied' : 'Copy enquiry text'}
            </button>
          </div>
        )}
      </div>
    </form>
  )
}
