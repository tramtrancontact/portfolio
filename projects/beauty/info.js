/* Vichy, YSL Beauty, La Roche-Posay
   What the home page shows for this project: Experience list, carousel, cards and popup.
   Pictures are read from the "images" folder next to this file. GUIDE.md explains every field. */
(window.PORTFOLIO ||= []).push({
  folder: 'beauty',
  job: 'vml',
  title: 'Vichy · YSL Beauty · La Roche-Posay',
  tagline: 'VML · Beauty social content',
  page: true,
  thumb: ['cover.jpg', 2000, 1250],
  summary: 'Five social projects for three beauty brands.',
  text: ['Advocacy, content direction, social content.'],
  blocks: [
    {
      type: 'cards', ratio: '16 / 9',
      items: [
        { image: 'vichy-serum.jpg', alt: 'Vichy Collagen Specialist 16 bonding serum' },
        { image: 'vichy-collagen-book.jpg', alt: 'Vichy Collagen 16 campaign activation book' },
        { image: 'ysl-cushion.jpg', alt: 'YSL cushion' },
        { image: 'ysl-myslf.jpg', alt: 'YSL MYSLF content direction' },
        { image: 'lrp-effaclar.jpg', alt: 'La Roche-Posay Effaclar advocacy' }
      ]
    }
  ]
});
