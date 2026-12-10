'use client'

import { useActionState, useState } from 'react'
import { Check } from 'lucide-react'
import { submitEnquiry, type EnquiryState } from '@/app/enquire/actions'
import { cn } from '@/lib/utils'

type Props = {
  initialType: 'rental' | 'purchase'
  initialBooth: string
  initialCity: string
  initialEvent: string
  boothNames: string[]
  purchasableNames: string[]
}

const initialState: EnquiryState = { status: 'idle' }

export function EnquiryForm({ initialType, initialBooth, initialCity, initialEvent, boothNames, purchasableNames }: Props) {
  const [type, setType] = useState(initialType)
  const [state, action, pending] = useActionState(submitEnquiry, initialState)
  const isPurchase = type === 'purchase'
  const options = isPurchase ? purchasableNames : boothNames
  const err = state.errors ?? {}

  if (state.status === 'success') {
    return (
      <div role="status" className={cn('flex flex-col items-start gap-5 rounded-2xl p-8 md:p-12', isPurchase ? 'bg-olive-soft' : 'bg-card')}>
        <span className="flex size-12 items-center justify-center rounded-full bg-foreground text-background">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h2 className="font-serif text-4xl font-medium">{state.message}</h2>
        <p className="text-base leading-relaxed text-muted-foreground">The team will be in touch using the contact details you shared.</p>
      </div>
    )
  }

  return (
    <div className={cn('rounded-2xl p-6 md:p-10', isPurchase ? 'bg-olive-soft/60' : 'bg-card')}>
      <div role="tablist" aria-label="Enquiry type" className="mb-8 grid grid-cols-2 gap-1 rounded-full bg-background p-1">
        {(['rental', 'purchase'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={type === t}
            onClick={() => setType(t)}
            className={cn(
              'min-h-11 rounded-full text-sm font-semibold transition-colors',
              type === t ? (t === 'purchase' ? 'bg-olive-deep text-primary-foreground' : 'bg-primary text-primary-foreground') : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {t === 'rental' ? 'Rental Enquiry' : 'Purchase Enquiry'}
          </button>
        ))}
      </div>

      <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
        {isPurchase ? 'For businesses and entrepreneurs interested in purchasing equipment.' : 'For weddings, corporate events, parties and brand activations.'}
      </p>

      <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
        <input type="hidden" name="type" value={type} />
        {initialEvent && !isPurchase && <input type="hidden" name="event" value={initialEvent} />}
        <Field label="Name" name="name" autoComplete="name" error={err.name} className="sm:col-span-2" />
        {!isPurchase && (
          <>
            <Field label="Event date" name="date" type="date" error={err.date} />
            <Field label="Event location" name="location" placeholder="City or venue" defaultValue={initialCity} error={err.location} />
          </>
        )}
        <div className={cn('flex flex-col gap-2', isPurchase ? '' : 'sm:col-span-2')}>
          <label htmlFor="booth" className="text-sm font-medium">
            {isPurchase ? 'Interested product' : 'Preferred booth'}
          </label>
          <select
            id="booth"
            name="booth"
            defaultValue={options.includes(initialBooth) ? initialBooth : ''}
            aria-invalid={!!err.booth}
            aria-describedby={err.booth ? 'booth-error' : undefined}
            className="min-h-12 rounded-lg border border-input bg-background px-4 text-base focus:border-olive-deep focus:outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="" disabled>
              Select a booth
            </option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
            {!isPurchase && <option>Not sure yet</option>}
          </select>
          {err.booth && (
            <p id="booth-error" className="text-sm text-destructive">
              {err.booth}
            </p>
          )}
        </div>
        {isPurchase && <Field label="City" name="city" autoComplete="address-level2" defaultValue={initialCity} error={err.city} />}
        <Field label="Email" name="email" type="email" autoComplete="email" error={err.email} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" error={err.phone} />

        {state.status === 'error' && (
          <p role="alert" className="text-sm text-destructive sm:col-span-2">
            {state.message}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className={cn(
            'min-h-12 rounded-full px-8 text-sm font-semibold text-primary-foreground transition-colors disabled:opacity-60 sm:col-span-2 sm:justify-self-start',
            isPurchase ? 'bg-olive-deep hover:bg-olive-deep/85' : 'bg-primary hover:bg-primary/85',
          )}
        >
          {pending ? 'Sending…' : isPurchase ? 'Request Purchase Information' : 'Send Rental Enquiry'}
        </button>
      </form>
    </div>
  )
}

function Field({
  label,
  name,
  error,
  className,
  ...props
}: { label: string; name: string; error?: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="min-h-12 rounded-lg border border-input bg-background px-4 text-base placeholder:text-muted-foreground/70 focus:border-olive-deep focus:outline-none focus:ring-2 focus:ring-ring/40 aria-[invalid=true]:border-destructive"
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
