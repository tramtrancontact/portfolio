/* PickDi
   What the home page shows for this project: Experience list, carousel, cards and popup.
   Pictures are read from the "images" folder next to this file. GUIDE.md explains every field. */
(window.PORTFOLIO ||= []).push({
  folder: 'pickdi',
  job: 'pickdi',
  title: 'PickDi: Anua × Medicube',
  tagline: 'KOL briefs · Product pages · Customer service',
  thumb: ['cover.jpg', 2000, 1250],
  summary: 'Content for two Korean skincare brands, Anua and Medicube, written for the US market.',
  text: ['A global marketing program for two Korean skincare brands, Anua and Medicube.'],
  points: [
    'Content briefs: wrote and designed briefs for US KOLs/KOCs',
    'KOL/KOC booking: identified and analyzed creators by audience demographics and engagement rate',
    'Product pages: wrote Product Detail Pages for Amazon, Shopee and TikTok Shop',
    'Customer service: handled cases with clear, policy-based emails'
  ],
  blocks: [
    { type: 'feature', image: 'pickdi-content-brief.jpg', title: 'Content brief',
      text: 'A full brief for US creators promoting ANUA Zero-Cast SPF 50+.', cta: 'Read the brief ↗',
      url: 'https://kimhaha.my.canva.site/anua-zero-cast' },
    { type: 'feature', image: 'kol-shortlist.jpg', title: 'KOL/KOC booking',
      text: 'A shortlist that compares tier, followers, average views and segment.', cta: 'View the list ↗',
      url: 'https://docs.google.com/spreadsheets/d/1EayYEvI_1j5I1lecacXSO8TFkI0cfQHP7Kk5eum_m5E/edit?usp=sharing' },
    { type: 'feature', image: 'pickdi-product-page.jpg', title: 'Product page',
      text: 'Benefit-led copy for ANUA Niacinamide 10 + TXA 4 Serum, made to scan quickly on a marketplace page.' },
    {
      type: 'emails', title: 'Customer service',
      items: [
        { title: 'Missing item, no proof',
          situation: 'The customer reports a missing item but has no unboxing photo or video, and asks for compensation.',
          reply: ['Hi Laura,', 'Thank you for reaching out and letting us know about your concern. We’re sorry to hear that an item in your package is missing.', 'To ensure fairness and accuracy for all customers, we do require clear unboxing photos or videos showing the package, shipping label, and contents upon opening in order to proceed with a missing-item claim. Unfortunately, without this documentation, we’re unable to verify the issue or offer compensation at this time.', 'If you’re able to locate any supporting evidence or additional information, please feel free to reply to this email and we’ll be happy to review it again.'] },
        { title: 'Delivery five days late',
          situation: 'A gifted product will arrive after the influencer’s shoot dates, so their expectations need managing.',
          reply: ['Hi Lisa,', 'I wanted to give you a quick update on your package for our collaboration.', 'Due to an unexpected logistics delay, the product will be delivered approximately 5 days later than originally planned. We’re sorry for the inconvenience, especially since we know you had already set aside time this week to shoot content.', 'Could you please let us know if this adjusted schedule affects your shooting plans or changes your posting timeline?'] },
        { title: 'Wrong product received',
          situation: 'The customer received product B instead of A and wants a replacement without returning it.',
          reply: ['Hi Lisa,', 'Thank you for reaching out and for providing the photo. We sincerely apologise for the inconvenience caused by receiving the incorrect item.', 'To ensure this is handled accurately, we’ll need the incorrectly received item returned so we can update our inventory records.', 'Free return: we’ve included a prepaid return shipping label in this email.', 'Fast replacement: as soon as the carrier scans your return package, we’ll immediately ship the correct item to you.'] }
      ]
    }
  ]
});
