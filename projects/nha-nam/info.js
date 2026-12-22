/* Nhã Nam Publishing
   What the home page shows for this project: Experience list, carousel, cards and popup.
   Pictures are read from the "images" folder next to this file. GUIDE.md explains every field. */
(window.PORTFOLIO ||= []).push({
  folder: 'nha-nam',
  job: 'freelance',
  title: 'Nhã Nam Publishing',
  tagline: 'Freelance · Social content & book events',
  thumb: ['cover.jpg', 2000, 1250],
  text: [
    'Creating book-related content for Nhã Nam and Nhã Nam Thư Quán, transforming literary stories and meaningful quotes into engaging social media posts.',
    'Assisting in organizing offline events, including book fairs and talk shows with industry experts.'
  ],
  links: [
    ['Nhã Nam', 'https://www.facebook.com/nhanampublishing'],
    ['Nhã Nam Thư Quán', 'https://www.facebook.com/nhanamthuquan.vn']
  ],
  blocks: [
    {
      type: 'cards', title: 'Posts', ratio: '900 / 1010',
      items: [
        { image: 'post-kati.jpg', title: 'The scientist who kept going', text: 'A post on Katalin Karikó and years of rejection.',
          url: 'https://www.facebook.com/nhanamthuquan.vn/posts/pfbid0cPqj1yrdcefJkhhHp16aJpX783nEDRgM5CzX4aG8vhd6TJ72UVXQLXe3BkUFHgtfl' },
        { image: 'post-mona.jpg', title: 'Mona’s Eyes', text: 'Fifty-two weeks to see the world, told through art.',
          url: 'https://www.facebook.com/nhanampublishing/posts/pfbid02JNsaAxuynHxncFJ5gTENq8Dck5jjRaWtruLu6kDpgRg5A6cKNGDN9PGiuQ5yt8qFl' },
        { image: 'post-ba.jpg', title: '“Why should I care for mom?”', text: 'A police officer’s story that opens a family debate.',
          url: 'https://www.facebook.com/nhanamthuquan.vn/posts/pfbid02Ai4S1VsvXfFyVKw5wrzGZB9Kuh2Bo71fkP1zTNUmr5h8FhPJxveZYCczNNgVPPYCl' }
      ]
    },
    {
      type: 'cards', title: 'Events', ratio: '1200 / 1150', columns: 2,
      items: [
        { image: 'event-book-street.jpg', title: 'A morning at the Book Street', text: 'A tidy-up workshop for primary school children in Ho Chi Minh City.',
          url: 'https://www.facebook.com/nhanamthuquan.vn/posts/s%C3%A1ng-nay-1352025-t%E1%BA%A1i-%C4%91%C6%B0%E1%BB%9Dng-s%C3%A1ch-tphcm-b%E1%BA%A7u-kh%C3%B4ng-kh%C3%AD-r%E1%BB%99n-r%C3%A0ng-v%C3%A0-tr%C3%A0n-%C4%91%E1%BA%A7y-n%C4%83ng-l%C6%B0/679729708003618/' },
        { image: 'event-mona.jpg', title: 'Mona’s Eyes book launch', text: 'The launch talk for the Vietnamese translation.', cta: 'Visit the fanpage ↗',
          url: 'https://www.facebook.com/nhanampublishing' }
      ]
    }
  ]
});
