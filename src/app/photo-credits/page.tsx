import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Photo credits | GEOS Enterprises' }

// Wikimedia Commons photos used on the site; CC BY / BY-SA require this attribution
const CREDITS = [
  [
    'Force Traveller ambulance, Kolkata',
    'Biswarup Ganguly',
    'CC BY 3.0',
    'https://commons.wikimedia.org/wiki/File:Ambulance_-_Force_Motors_-_Traveller_-_Kolkata_2015-02-06_5788.JPG',
  ],
  [
    'Toyota Innova Crysta, front',
    'Premnath Kudva',
    'CC BY-SA 4.0',
    'https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta_2.4_Z_front_right.jpg',
  ],
  [
    'Toyota Innova Crysta, side',
    'Premnath Kudva',
    'CC BY-SA 4.0',
    'https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta_2.4_Z_side.jpg',
  ],
  [
    'Force Traveller, Leh-Manali Highway',
    'Yann Forget',
    'CC BY-SA 3.0',
    'https://commons.wikimedia.org/wiki/File:Force_Traveller,_Leh-Manali_Highway.jpg',
  ],
  [
    'Force Traveller 26, Agra',
    'Biswarup Ganguly',
    'CC BY 3.0',
    'https://commons.wikimedia.org/wiki/File:Force_Motors_-_Traveller_26_-_Agra_2014-05-14_4222.JPG',
  ],
  [
    'Toyota Fortuner',
    'Alex Neman',
    'CC BY-SA 4.0',
    'https://commons.wikimedia.org/wiki/File:2018_Toyota_Fortuner_2.4_TRD_Sportivo,_Ciater,_Subang.jpg',
  ],
]

export default function PhotoCreditsPage() {
  return (
    <main className="container-wide max-w-3xl py-16">
      <h1>Photo credits</h1>
      <ul className="mt-8 space-y-4">
        {CREDITS.map(([what, who, licence, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-accent">
              {what}
            </a>
            <span className="text-slate-muted">
              {' '}
              · {who}, {licence}
            </span>
          </li>
        ))}
      </ul>
    </main>
  )
}
