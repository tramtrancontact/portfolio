/* Techcombank
   What the home page shows for this project: Experience list, carousel, cards and popup.
   Pictures are read from the "images" folder next to this file.

   job      Experience chapter: imp, vml, pickdi or freelance
   thumb    main picture: file, width, height in pixels
   logo     only when the main picture is a logo: the colour behind it
   url      live link for the "Visit website" button (optional)
   page     true when this folder has its own page, index.html
   text     short paragraphs in the popup
   images   pictures in the popup: file, short description */
(window.PORTFOLIO ||= []).push({
  folder: 'techcombank',
  job: 'vml',
  title: 'Techcombank',
  tagline: 'VML · Concert, marathon & livestream',
  page: true,
  thumb: ['tcb-cover.jpg', 2400, 1230],
  text: [
    'A points feature launched through a concert.',
    'A marathon about willpower.',
    'A livestream that turns card benefits into a race.'
  ],
  images: [
    ['tcb-concert-board.jpg', 'Social content for the ATVNCG concert, Day 5, 6'],
    ['tcb-marathon-board.jpg', 'Marathon 2025 execution plan. Approach: raise the bar never looks easy.'],
    ['tcb-livestream-board.jpg', 'Livestream series The Shopping Race, episode 1 The Tech Race and episode 2 The Festive Race']
  ]
});
