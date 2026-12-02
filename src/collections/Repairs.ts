import type { CollectionConfig } from 'payload'
import { editorsOnlyField, publicContent } from '../access'
import { price } from './fields'

// The repairs the clinic can do, each with its price.
export const Repairs: CollectionConfig = {
  slug: 'repairs',
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    price,
    {
      name: 'description',
      type: 'textarea',
    },
    // Reverse side from the W6 instructions; only editors may read booking details.
    {
      ...({ name: 'bookings', type: 'join', collection: 'bookings', on: 'repairs' } as const),
      access: {
        read: editorsOnlyField,
      },
    },
  ],
}
