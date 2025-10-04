
import { defineField, defineType, defineArrayMember } from 'sanity'
import { CalendarIcon } from '@sanity/icons'

export default defineType({
  name: 'workout',
  title: 'Workout',
  description: 'A workout session with user, date, duration, and performed exercises.',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'userId',
      title: 'User ID',
      description: 'The Clerk user ID of the person who performed the workout.',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      description: 'The date and time when the workout was performed.',
      type: 'datetime',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration (seconds)',
      description: 'The total duration of the workout in seconds.',
      type: 'number',
      validation: Rule => Rule.required().min(1),
    }),
    defineField({
      name: 'exercises',
      title: 'Exercises',
      description: 'The exercises performed in this workout, including reps and weight.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'workoutExercise',
          title: 'Workout Exercise',
          fields: [
            defineField({
              name: 'exercise',
              title: 'Exercise',
              description: 'Reference to the exercise performed.',
              type: 'reference',
              to: [{ type: 'exercise' }],
              validation: Rule => Rule.required(),
            }),
            defineField({
              name: 'sets',
              title: 'Sets',
              description: 'Sets performed for this exercise, each with reps, weight, and weight unit.',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'exerciseSet',
                  title: 'Exercise Set',
                  fields: [
                    defineField({
                      name: 'reps',
                      title: 'Reps',
                      description: 'Number of repetitions performed in this set.',
                      type: 'number',
                      validation: Rule => Rule.required().min(1),
                    }),
                    defineField({
                      name: 'weight',
                      title: 'Weight',
                      description: 'Weight used for this set.',
                      type: 'number',
                      validation: Rule => Rule.min(0),
                    }),
                    defineField({
                      name: 'weightUnit',
                      title: 'Weight Unit',
                      description: 'Unit of the weight (lbs or kg).',
                      type: 'string',
                      options: {
                        list: [
                          { title: 'Pounds (lbs)', value: 'lbs' },
                          { title: 'Kilograms (kg)', value: 'kg' },
                        ],
                        layout: 'radio',
                      },
                      validation: Rule => Rule.required(),
                    }),
                  ],
                }),
              ],
              validation: Rule => Rule.required().min(1),
            }),
          ],
          preview: {
            select: {
              exercise: 'exercise.name',
            },
            prepare(selection) {
              return {
                title: selection.exercise || 'Exercise',
              }
            },
          },
        }),
      ],
      validation: Rule => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      userId: 'userId',
      date: 'date',
      duration: 'duration',
      exercises: 'exercises',
    },
    prepare(selection) {
      const { userId, date, duration, exercises } = selection
      const workoutDate = date ? new Date(date).toLocaleDateString() : 'Unknown date'
      const durationMinutes = duration ? Math.round(duration / 60) : null
      const exerciseCount = exercises ? exercises.length : 0
      return {
        title: `${userId ? userId : 'Unknown User'} • ${workoutDate}`,
        subtitle: `${exerciseCount} exercise${exerciseCount === 1 ? '' : 's'} • ${durationMinutes !== null ? durationMinutes + ' min' : 'No duration'}`,
      }
    },
  },
})
