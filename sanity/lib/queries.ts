import { groq } from 'next-sanity'

// Fetch all commercial projects
export const getCommercialProjectsQuery = groq`
  *[_type == "commercialProject"] | order(date desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    mainImage,
    "lqip": mainImage.asset->metadata.lqip,
    "ratio": mainImage.asset->metadata.dimensions.aspectRatio,
    gallery,
    description,
    client,
    date
  }
`

// Fetch all personal projects
export const getPersonalProjectsQuery = groq`
  *[_type == "personalProject"] | order(date desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    mainImage,
    "lqip": mainImage.asset->metadata.lqip,
    "ratio": mainImage.asset->metadata.dimensions.aspectRatio,
    gallery,
    description,
    date
  }
`

// Fetch all products / shop items
export const getProductsQuery = groq`
  *[_type == "product"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    mainImage,
    "lqip": mainImage.asset->metadata.lqip,
    "ratio": mainImage.asset->metadata.dimensions.aspectRatio,
    gallery,
    format,
    description,
    details,
    price,
    link
  }
`
