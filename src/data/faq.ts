// Shared by the homepage FAQ section and the chat assistant.
// GEOS answers use only facts confirmed on the 30 March 2026 site; anything else says "ask us".
export type Faq = { q: string; a: string }

export const GEOS_FAQ: Faq[] = [
  {
    q: 'Are all GEOS vehicles taxi plated?',
    a: 'Yes. Every vehicle we run is commercially registered with a yellow taxi plate and commercial insurance. No private-plate vehicles, no exceptions.',
  },
  {
    q: 'What vehicles can I hire?',
    a: 'Sedans, SUVs, Toyota Innova Crysta, Force Traveller (12 to 26 seats), minibuses, buses and ambulances, all with drivers.',
  },
  {
    q: 'How fast do you respond to a request?',
    a: 'Send the request form and a fleet manager calls you back within 2 hours with a quote. For anything urgent, call dispatch on +91-92274-76900, open 24×7.',
  },
  {
    q: 'Do you work with government bodies and PSUs?',
    a: 'Yes. Since 1988 we have run fleets for PSUs, government bodies and large companies, including ONGC, BPCL, Vedanta, GVK EMRI and Adani.',
  },
  {
    q: 'Can I buy a used vehicle from your fleet?',
    a: 'Yes. Vehicles retired from our fleet are listed on the Marketplace with year, km driven and taxi-plate papers. Price is shared on call.',
  },
]

export const INDIA_FAQ: Faq[] = [
  {
    q: 'Why does a hired vehicle need a yellow taxi plate?',
    a: 'In India a vehicle carrying passengers for payment must be registered as a commercial (transport) vehicle, which gets the yellow plate. A private white-plate car used for hire is not covered by its insurance and can be stopped and fined.',
  },
  {
    q: 'What is an All India Tourist Permit?',
    a: 'A permit under the Motor Vehicles Act that lets a tourist vehicle travel across state borders without separate permits for each state. Ask for it when your trips cross states.',
  },
  {
    q: 'What is contract carriage?',
    a: 'A commercial vehicle hired as a whole by one customer for an agreed trip or period, like staff transport, rather than picking up passengers along a route. Most corporate and government fleet hire is contract carriage.',
  },
  {
    q: 'Who pays tolls, parking and state entry tax?',
    a: 'It depends on the contract. Many fleet contracts bill these at actuals on top of the rent. Confirm it in your quote before the trip.',
  },
  {
    q: 'What should a fleet contract with a driver include?',
    a: 'Vehicle type and count, duty hours and km per day, extra-hour and extra-km rates, driver allowance and night charges, replacement vehicle on breakdown, and who covers fuel, tolls and parking.',
  },
]
