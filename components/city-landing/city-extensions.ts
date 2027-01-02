import { ghaziabadPage } from '@/data/ghaziabad-page'
import { bengaluruPage } from '@/data/bengaluru-page'
import type { ComponentType } from 'react'
import { DelhiLanding } from './custom/delhi/delhi-landing'
import { chandigarhPage } from '@/data/chandigarh-page'
import { noidaPage } from '@/data/noida-page'
import { bhopalPage } from '@/data/bhopal-page'
import { gurugramPage } from '@/data/gurugram-page'
import { gandhinagarPage } from '@/data/gandhinagar-page'
import { faridabadPage } from '@/data/faridabad-page'
import { hyderabadPage } from '@/data/hyderabad-page'
import { jaipurPage } from '@/data/jaipur-page'
import { ahmedabadPage } from '@/data/ahmedabad-page'
import { udaipurPage } from '@/data/udaipur-page'
import { dehradunPage } from '@/data/dehradun-page'
import { mumbaiPage } from '@/data/mumbai-page'
import { punePage } from '@/data/pune-page'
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
  bengaluru: { experience: bengaluruPage },
  delhi: { Page: DelhiLanding },
  chandigarh: { experience: chandigarhPage },
  noida: { experience: noidaPage },
  bhopal: { experience: bhopalPage },
  gurugram: { experience: gurugramPage },
  gandhinagar: { experience: gandhinagarPage },
  faridabad: { experience: faridabadPage },
  hyderabad: { experience: hyderabadPage },
  jaipur: { experience: jaipurPage },
  ahmedabad: { experience: ahmedabadPage },
  udaipur: { experience: udaipurPage },
  dehradun: { experience: dehradunPage },
  mumbai: { experience: mumbaiPage },
  pune: { experience: punePage },
}
