import { Client } from '@/types'

export const clients: Client[] = [
  {
    id: 'c001',
    name: 'BPCL',
    logoPath: '/images/clients/bpcl.jpg',
    category: 'Government/PSU',
    description: 'Bharat Petroleum Corporation Limited',
  },
  {
    id: 'c002',
    name: 'ONGC',
    logoPath: '/images/clients/ongc.jpg',
    category: 'Government/PSU',
    description: 'Oil and Natural Gas Corporation',
  },
  {
    id: 'c003',
    name: 'NCLT',
    logoPath: '/images/clients/nclt.jpg',
    category: 'Government/PSU',
    description: 'National Company Law Tribunal',
  },
  {
    id: 'c004',
    name: 'EIL',
    logoPath: '/images/clients/eil.jpg',
    category: 'Government/PSU',
    description: 'Engineers India Limited',
  },
  {
    id: 'c005',
    name: 'IFFCO',
    logoPath: '/images/clients/iffco.jpg',
    category: 'Government/PSU',
    description: 'Indian Farmers Fertiliser Cooperative',
  },
  {
    id: 'c006',
    name: 'NHSRCL',
    logoPath: '/images/clients/nhsrcl.jpg',
    category: 'Government/PSU',
    description: 'National High Speed Rail Corporation Limited',
  },
  {
    id: 'c007',
    name: 'GVK 112',
    logoPath: '/images/clients/call-112.jpg',
    category: 'Government/PSU',
    description: 'Jan Rakshak Emergency Services — 112',
  },
  {
    id: 'c008',
    name: 'GVK EMRI',
    logoPath: '/images/clients/gvk-emri.jpg',
    category: 'Government/PSU',
    description: 'EMRI Green Health Services — GVK Enterprise',
  },
  {
    id: 'c009',
    name: 'Vedanta',
    logoPath: '/images/clients/vedanta.jpg',
    category: 'Private/Foundation',
    description: 'Vedanta Resources',
  },
  {
    id: 'c010',
    name: 'Adani',
    logoPath: '/images/clients/adani.jpg',
    category: 'Private/Foundation',
    description: 'Adani Group',
  },
]

/** Names as set on the site, in the order of the tender file */
export const CLIENT_NAMES = [
  'ONGC',
  'BPCL',
  'Vedanta',
  'Adani',
  'IFFCO',
  'NHSRCL',
  'NCLT',
  'EIL',
  '112',
  'EMRI Green Health Services',
] as const
