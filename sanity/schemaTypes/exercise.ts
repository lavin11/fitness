
import { defineField, defineType } from 'sanity'
import { DocumentIcon } from '@sanity/icons'

export default defineType({
  name: 'exercise',
  title: 'Exercise',
  description: 'A single exercise with name, description, difficulty, image, video, and active status.',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      description: 'The name of the exercise.',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      description: 'A short description of the exercise.',
      type: 'text',
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty',
      description: 'The difficulty level of the exercise.',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'beginner' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Advanced', value: 'advanced' },
        ],
        layout: 'radio',
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      description: 'An image representing the exercise.',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'Alternative text for the image for accessibility and SEO.',
        }),
      ],
    }),
    defineField({
      name: 'videoURL',
      title: 'Video URL',
      description: 'A URL to a video demonstrating the exercise.',
      type: 'url',
    }),
    defineField({
      name: 'isActive',
      title: 'Is Active',
      description: 'Whether this exercise is currently active and should be shown.',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})
