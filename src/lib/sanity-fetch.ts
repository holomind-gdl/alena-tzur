import { client } from '@/sanity/lib/client'
import {
  courseQuery,
  faqQuery,
  instructorQuery,
  modulesQuery,
  pricingQuery,
  resultsQuery,
  siteSettingsQuery,
} from '@/sanity/queries'
import {
  brand,
  course as courseFallback,
  email,
  faq as faqFallback,
  instructor as instructorFallback,
  modules as modulesFallback,
  navLinks,
  phone,
  location,
  pricing as pricingFallback,
  results as resultsFallback,
} from '@/lib/data'
import type {
  Course,
  CourseModule,
  FaqItem,
  Instructor,
  NavLink,
  PricingPlan,
  SiteSettings,
  Stat,
  StudentResult,
} from '@/lib/types'

type RawDoc = Record<string, unknown>

const REVALIDATE_SECONDS = 60

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value : undefined
}

function asNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}

function asStats(value: unknown): Stat[] {
  if (!Array.isArray(value)) return []
  return value
    .map((item) => {
      if (!item || typeof item !== 'object') return null
      const stat = item as RawDoc
      const valueText = asString(stat.value)
      const label = asString(stat.label)
      return valueText && label ? { value: valueText, label } : null
    })
    .filter((item): item is Stat => item !== null)
}

function idNumber(id: unknown): number | undefined {
  if (typeof id !== 'string') return undefined
  const match = /(\d+)$/.exec(id)
  return match ? Number(match[1]) : undefined
}

function sortByIdNumber(items: unknown[]): RawDoc[] {
  return [...items]
    .filter((item): item is RawDoc => Boolean(item) && typeof item === 'object')
    .sort(
      (a, b) =>
        (idNumber(a._id) ?? Number.MAX_SAFE_INTEGER) -
        (idNumber(b._id) ?? Number.MAX_SAFE_INTEGER)
    )
}

async function fetchOrFallback<T>(
  query: string,
  fallback: T,
  normalize?: (data: unknown) => T | null
): Promise<T> {
  try {
    const data = await client.fetch<unknown>(
      query,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } }
    )
    if (data == null) return fallback
    if (Array.isArray(data) && data.length === 0) return fallback
    if (normalize) return normalize(data) ?? fallback
    return data as T
  } catch {
    return fallback
  }
}

function normalizeCourse(data: unknown): Course | null {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null
  const doc = data as RawDoc
  const name = asString(doc.name)
  if (!name) return null
  const stats = asStats(doc.stats)
  return {
    name,
    headline: asString(doc.headline) ?? courseFallback.headline,
    subtitle: asString(doc.subtitle) ?? courseFallback.subtitle,
    description: asString(doc.description) ?? courseFallback.description,
    price: asString(doc.price) ?? courseFallback.price,
    oldPrice: asString(doc.oldPrice),
    stats: stats.length > 0 ? stats : courseFallback.stats,
  }
}

function normalizeModules(data: unknown): CourseModule[] | null {
  if (!Array.isArray(data)) return null
  const modules = sortByIdNumber(data)
    .map((doc, index) => {
      const fallback = modulesFallback[index]
      const title = asString(doc.title) ?? fallback?.title
      if (!title) return null
      const topics = asStringArray(doc.topics)
      return {
        id: idNumber(doc._id) ?? index + 1,
        title,
        lessons: asNumber(doc.lessons) ?? fallback?.lessons ?? 0,
        description: asString(doc.description) ?? fallback?.description ?? '',
        topics: topics.length > 0 ? topics : (fallback?.topics ?? []),
      } satisfies CourseModule
    })
    .filter((item): item is CourseModule => item !== null)
  return modules.length > 0 ? modules : null
}

function normalizeInstructor(data: unknown): Instructor | null {
  const doc = Array.isArray(data) ? data[0] : data
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) return null
  const instructor = doc as RawDoc
  const name = asString(instructor.name)
  if (!name) return null
  const credentials = asStringArray(instructor.credentials)
  const stats = asStats(instructor.stats)
  return {
    name,
    title: asString(instructor.title) ?? instructorFallback.title,
    bio: asString(instructor.bio) ?? instructorFallback.bio,
    credentials:
      credentials.length > 0 ? credentials : instructorFallback.credentials,
    stats: stats.length > 0 ? stats : instructorFallback.stats,
  }
}

function normalizeResults(data: unknown): StudentResult[] | null {
  if (!Array.isArray(data)) return null
  const results = sortByIdNumber(data)
    .map((doc, index) => {
      const fallback = resultsFallback[index]
      const name = asString(doc.name) ?? fallback?.name
      if (!name) return null
      return {
        name,
        before: asString(doc.before) ?? fallback?.before ?? '',
        after: asString(doc.after) ?? fallback?.after ?? '',
        timeline: asString(doc.timeline) ?? fallback?.timeline ?? '',
        quote: asString(doc.quote) ?? fallback?.quote ?? '',
      } satisfies StudentResult
    })
    .filter((item): item is StudentResult => item !== null)
  return results.length > 0 ? results : null
}

const PRICING_ORDER: Record<string, number> = {
  'pricing-basic': 1,
  'pricing-pro': 2,
  'pricing-premium': 3,
}

function normalizePricing(data: unknown): PricingPlan[] | null {
  if (!Array.isArray(data)) return null
  const plans = [...data]
    .filter((item): item is RawDoc => Boolean(item) && typeof item === 'object')
    .sort(
      (a, b) =>
        (PRICING_ORDER[String(a._id)] ?? 99) -
        (PRICING_ORDER[String(b._id)] ?? 99)
    )
    .map((doc, index): PricingPlan | null => {
      const fallback = pricingFallback[index]
      const name = asString(doc.name) ?? fallback?.name
      if (!name) return null
      const features = asStringArray(doc.features)
      return {
        id: asString(doc._id) ?? fallback?.id ?? `plan-${index + 1}`,
        name,
        price: asString(doc.price) ?? fallback?.price ?? '',
        oldPrice: asString(doc.oldPrice),
        description: asString(doc.description) ?? fallback?.description ?? '',
        features: features.length > 0 ? features : (fallback?.features ?? []),
        cta: asString(doc.cta) ?? fallback?.cta ?? 'Записаться',
        popular:
          typeof doc.popular === 'boolean'
            ? doc.popular
            : (fallback?.popular ?? false),
      } satisfies PricingPlan
    })
    .filter((item): item is PricingPlan => item !== null)
  return plans.length > 0 ? plans : null
}

function normalizeFaq(data: unknown): FaqItem[] | null {
  if (!Array.isArray(data)) return null
  const items = sortByIdNumber(data)
    .map((doc, index) => {
      const fallback = faqFallback[index]
      const question = asString(doc.question) ?? fallback?.question
      if (!question) return null
      return {
        question,
        answer: asString(doc.answer) ?? fallback?.answer ?? '',
      } satisfies FaqItem
    })
    .filter((item): item is FaqItem => item !== null)
  return items.length > 0 ? items : null
}

function normalizeSiteSettings(data: unknown): SiteSettings | null {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null
  const doc = data as RawDoc
  const links = Array.isArray(doc.navLinks)
    ? doc.navLinks
        .map((item) => {
          if (!item || typeof item !== 'object') return null
          const link = item as RawDoc
          const href = asString(link.href)
          const label = asString(link.label)
          return href && label ? ({ href, label } satisfies NavLink) : null
        })
        .filter((item): item is NavLink => item !== null)
    : []
  const brandName = asString(doc.brand)
  if (!brandName) return null
  return {
    brand: brandName,
    email: asString(doc.email) ?? email,
    phone: asString(doc.phone) ?? phone,
    location: asString(doc.location) ?? location,
    navLinks: links.length > 0 ? links : navLinks,
  }
}

const settingsFallback: SiteSettings = { brand, navLinks, email, phone, location }

export function getSiteSettings() {
  return fetchOrFallback(siteSettingsQuery, settingsFallback, normalizeSiteSettings)
}

export function getCourse() {
  return fetchOrFallback(courseQuery, courseFallback, normalizeCourse)
}

export function getModules() {
  return fetchOrFallback(modulesQuery, modulesFallback, normalizeModules)
}

export function getInstructor() {
  return fetchOrFallback<Instructor>(
    instructorQuery,
    instructorFallback,
    normalizeInstructor
  )
}

export function getResults() {
  return fetchOrFallback(resultsQuery, resultsFallback, normalizeResults)
}

export function getPricing() {
  return fetchOrFallback(pricingQuery, pricingFallback, normalizePricing)
}

export function getFAQ() {
  return fetchOrFallback(faqQuery, faqFallback, normalizeFaq)
}
