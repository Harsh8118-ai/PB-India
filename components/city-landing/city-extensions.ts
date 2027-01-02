import { ghaziabadPage } from '@/data/ghaziabad-page'
import type { ComponentType } from 'react'
import { DelhiLanding } from './custom/delhi/delhi-landing'
import { noidaPage } from '@/data/noida-page'
import { gurugramPage } from '@/data/gurugram-page'
import { faridabadPage } from '@/data/faridabad-page'
import { jaipurPage } from '@/data/jaipur-page'
import { udaipurPage } from '@/data/udaipur-page'
import { mumbaiPage } from '@/data/mumbai-page'
import type { CityExperienceContent } from '@/types/city-experience'
import type { City, CitySectionId, CitySlug } from '@/types/city'

type CityComponent = ComponentType<{ city: City }>

export interface CityExtension {
  /** A bespoke landing page composed from shared site components. Route metadata stays shared. */
  Page?: CityComponent
  /** Opt in to the reusable rental-first layout with original city content. */
  experience?: CityExperienceContent
  /** Replaces the standard split hero for this city. */
  Hero?: CityComponent
  /** Extra components rendered straight after the named section ('hero' = after the hero). */
  after?: Partial<Record<CitySectionId | 'hero', CityComponent>>
}

/**
 * Optional city-specific components. Cities without an extension render the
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
export const cityExtensions: Partial<Record<CitySlug, CityExtension>> = {
  ghaziabad: { experience: ghaziabadPage },
  delhi: { Page: DelhiLanding },
  noida: { experience: noidaPage },
  gurugram: { experience: gurugramPage },
  faridabad: { experience: faridabadPage },
  jaipur: { experience: jaipurPage },
  udaipur: { experience: udaipurPage },
  mumbai: { experience: mumbaiPage },
}
