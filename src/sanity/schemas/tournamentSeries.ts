import { defineField, defineType } from 'sanity'

export const tournamentSeries = defineType({
  name: 'tournamentSeries',
  title: 'Tournament Series',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'e.g. "Smashing Grounds", "Suncoast Smash"',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'schedule',
      title: 'Schedule',
      type: 'string',
      description: 'e.g. "Weekly Tuesdays", "Monthly", "Bi-weekly Fridays"',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'City or venue (optional)',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'Short blurb about the vibe / format',
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
      description: 'start.gg, Discord, or socials (optional)',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
      ],
    }),
    defineField({
      name: 'media',
      title: 'Media (pics + videos)',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
          ],
        },
        {
          type: 'object',
          name: 'videoEmbed',
          title: 'Video Embed',
          fields: [
            defineField({
              name: 'url',
              title: 'Video URL',
              type: 'url',
              description: 'YouTube, Vimeo, or Twitch URL',
              validation: (r) => r.required(),
            }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
          ],
          preview: {
            select: { title: 'caption', subtitle: 'url' },
            prepare: ({ title, subtitle }) => ({
              title: title || 'Video',
              subtitle,
            }),
          },
        },
        {
          type: 'file',
          name: 'videoFile',
          title: 'Uploaded Video',
          options: { accept: 'video/*' },
          fields: [
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      description: 'Used to pick the "most recent" post featured on the homepage',
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'order',
      title: 'Sort order',
      type: 'number',
      description: 'Lower numbers appear first on the full Our Tournaments page',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Manual order',
      name: 'manualOrder',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Newest first',
      name: 'newest',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'schedule',
      media: 'coverImage',
    },
  },
})
