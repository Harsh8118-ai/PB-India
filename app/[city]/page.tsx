import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CityLanding } from '@/components/city-landing/city-landing'
import { JsonLd } from '@/components/seo/json-ld'
import { CITY_PATH_PREFIX, cities, getCityByRouteParam } from '@/data/cities'
import { crumbs } from '@/lib/breadcrumbs'
import { cityMetadata } from '@/lib/metadata'
import { breadcrumbListSchema, cityServiceSchema } from '@/lib/structured-data'

export const dynamicParams = false

type Props = { params: Promise<{ city: string }> }

export function generateStaticParams() {
  return cities.map((c) => ({ city: `${CITY_PATH_PREFIX}${c.slug}` }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCityByRouteParam((await params).city)
  return city ? cityMetadata(city) : {}
}

export default async function Page({ params }: Props) {
  const city = getCityByRouteParam((await params).city)
  if (!city) notFound()
  return (
    <>
      <JsonLd data={[cityServiceSchema(city), breadcrumbListSchema(crumbs.city(city))]} />
      <CityLanding city={city} />
    </>
  )
}
