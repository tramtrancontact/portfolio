/* House To Home
   What the home page shows for this project: Experience list, carousel, cards and popup.
   Pictures are read from the "images" folder next to this file. GUIDE.md explains every field. */
(window.PORTFOLIO ||= []).push({
  folder: 'house-to-home',
  job: 'freelance',
  title: 'House To Home',
  tagline: 'Freelance · Fanpage content',
  url: 'https://www.facebook.com/housetoyourhome/photos',
  cta: 'Visit the fanpage ↗',
  thumb: ['cover.jpg', 2000, 1250],
  text: [
    'Fanpage content design, writing and monthly content ideation for a professional wardrobe organizer certified by the London College of Fashion.'
  ],
  blocks: [
    {
      type: 'slides', title: 'Fanpage posts', unit: 'Post', ratio: '4 / 3',
      items: [
        ['slide-1.jpg', 'Clear the clutter, ready for guests: consultation post'],
        ['slide-2.jpg', '104 hours a year spent choosing clothes'],
        ['slide-3.jpg', 'Morning stress over what to wear'],
        ['slide-4.jpg', 'Makeover of a 300 m² penthouse wardrobe'],
        ['slide-5.jpg', 'Before and after'],
        ['slide-6.jpg', 'Facebook cover: unlock the potential of your family wardrobe']
      ]
    }
  ]
});
