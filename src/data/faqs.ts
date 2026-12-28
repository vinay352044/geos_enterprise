export interface Faq {
  q: string
  a: string
}

export const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: 'Hiring a vehicle',
    items: [
      {
        q: 'Why does a hired vehicle need a yellow plate?',
        a: 'In India a vehicle that carries passengers for hire has to be registered as a commercial vehicle, and that shows as a yellow number plate. Every GEOS vehicle is commercially plated, with its permit and commercial insurance.',
      },
      {
        q: 'What vehicles can I hire?',
        a: 'Sedans, SUVs, luxury SUVs, Tempo Travellers, minibuses and buses. One vehicle or a hundred.',
      },
      {
        q: 'Does the vehicle come with a driver?',
        a: 'Yes. Vehicles hired for a trip arrive with a driver. Put timings, stops and anything else the driver should know in the notes on the request slip.',
      },
      {
        q: 'How fast do you respond?',
        a: 'A fleet manager calls you back within 2 hours of your request. Dispatch is staffed day and night.',
      },
      {
        q: 'What will it cost?',
        a: 'It depends on the vehicle, the dates and the route, so the fleet manager gives you a price on the call. Sending a request costs nothing and takes no payment.',
      },
      {
        q: 'Why do you text me a code?',
        a: 'To confirm the mobile number is yours, so our call reaches the right person. If the code does not arrive, call dispatch and we take the request by phone.',
      },
      {
        q: 'My plans changed. What do I do?',
        a: 'Call dispatch, at any hour, and give the reference number shown when you sent your request.',
      },
    ],
  },
  {
    title: 'Contracts and tenders',
    items: [
      {
        q: 'Do you work with government bodies and PSUs?',
        a: 'Yes, since 1988. The company file on this page has what a bid evaluation asks for.',
      },
      {
        q: 'Can your vehicles work outside Gujarat?',
        a: 'Yes. Our cars run on All India Tourist Permits, and our Travellers, minibuses and buses on All India Contract Carriage Permits. Tell us the state and the site when you send your request.',
      },
      {
        q: 'Do you give GST invoices?',
        a: 'Yes. GEOS Enterprises is GST registered and every contract is invoiced with GST. Our GSTIN is in the company file.',
      },
    ],
  },
  {
    title: 'Buying a used vehicle',
    items: [
      {
        q: 'Can I buy a used vehicle from your fleet?',
        a: 'Yes. We sell vehicles retired from our own fleet directly, without a dealer in between. Open any vehicle for sale to see its year, kilometres and price.',
      },
      {
        q: 'Can I use a taxi plated vehicle as a private car?',
        a: 'Not until its registration is changed. The regional transport office (RTO) handles the change from commercial to private, and the steps and tax depend on the vehicle and the office. Check with your RTO before you buy.',
      },
    ],
  },
]
