import {defineField, defineType} from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product / Shop',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery Images',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'format',
      title: 'Format',
      description: 'What the visitor receives. Shown under the title in Prints.',
      type: 'string',
      options: {list: ['Print', 'Postcard', 'Framed print'], layout: 'radio'},
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'details',
      title: 'Details (Features, Specs)',
      type: 'array',
      of: [{type: 'block'}], // Rich text
    }),
    defineField({
      name: 'price',
      title: 'Price (Optional)',
      type: 'string',
    }),
    defineField({
      name: 'link',
      title: 'External Link / Store Link',
      type: 'url',
    }),
  ],
})
