import Image from 'next/image'
import type { SiteImage } from '@/types/product'
import { cn } from '@/lib/utils'

/**
 * Renders a site image inside a sized frame, or a tonal placeholder when no
 * image exists yet. AI illustrations are labelled so they are never mistaken
 * for genuine event photography. `children` render as overlays (badges, arrows).
 */
export function MediaFrame({
  image,
  label,
  sizes,
  priority = false,
  showTag = false,
  className,
  imgClassName,
  children,
}: {
  image: SiteImage | null
  /** Shown on the placeholder when `image` is null. */
  label?: string
  sizes: string
  priority?: boolean
  showTag?: boolean
  className?: string
  imgClassName?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn('relative overflow-hidden bg-muted', className)}>
      {image ? (
        <>
          <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} fetchPriority={priority ? 'high' : undefined} className={cn('object-cover', imgClassName)} />
          {showTag && image.kind === 'illustration' && (
            <span className="absolute bottom-3 left-3 bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground">Illustration</span>
          )}
        </>
      ) : (
        <div role="img" aria-label={label ? `Image placeholder for ${label}` : 'Image placeholder'} className="flex size-full flex-col items-center justify-center gap-3 bg-olive-soft p-6 text-center">
          <span className="font-serif text-3xl text-foreground/80 md:text-4xl">{label ?? 'Indian Booths'}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-olive-deep">Imagery coming soon</span>
        </div>
      )}
      {children}
    </div>
  )
}

export function IllustrationNote({ className }: { className?: string }) {
  return (
    <p className={cn('text-xs leading-relaxed text-muted-foreground', className)}>
      Images on this site are illustrations created for design purposes. They are not photographs of real events, and we will replace them with real photography.
    </p>
  )
}
