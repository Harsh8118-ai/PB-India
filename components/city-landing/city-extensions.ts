import type { ComponentType } from 'react'
import type { City, CitySectionId, CitySlug } from '@/types/city'

type CityComponent = ComponentType<{ city: City }>

export interface CityExtension {
  /** Replaces the standard split hero for this city. */
  Hero?: CityComponent
  /** Extra components rendered straight after the named section ('hero' = after the hero). */
  after?: Partial<Record<CitySectionId | 'hero', CityComponent>>
}

/**
 * Optional city-specific components. Empty by default, so every city renders the
 * standard page. To customise a city, create a component (any Server or Client
 * Component taking `{ city }`) and register it here, for example:
 *
 *   import { DelhiVenueMap } from './custom/delhi-venue-map'
 *   export const cityExtensions: Partial<Record<CitySlug, CityExtension>> = {
 *     delhi: { after: { venue: DelhiVenueMap } },
 *     mumbai: { Hero: MumbaiHero },
 *   }
 *
 * For text-and-image sections, prefer `customisation.extraSections` in
 * `data/cities.ts`, which needs no code at all.
 */
export const cityExtensions: Partial<Record<CitySlug, CityExtension>> = {}
