import type { CitySectionId } from '@/types/city'

/** Default order of the standard city landing page sections. A city can override it via `customisation.sectionOrder`. */
export const DEFAULT_CITY_SECTION_ORDER: CitySectionId[] = ['intro', 'services', 'booths', 'events', 'local', 'venue', 'quick-enquiry', 'process', 'faq', 'links']
