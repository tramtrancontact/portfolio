/* IMP Marketing
   What the home page shows for this project: Experience list, carousel, cards and popup.
   Pictures are read from the "images" folder next to this file. GUIDE.md explains every field. */
(window.PORTFOLIO ||= []).push({
  folder: 'imp',
  job: 'imp',
  title: 'IMP Marketing',
  tagline: 'Case studies · Blog content · Social media',
  url: 'https://impmarketing.co/',
  thumb: ['blog-1.jpg', 1200, 630],
  text: [
    'Writing blog content for IMP Marketing, including 60+ SEO & GEO articles and eCommerce case studies featuring brands such as Sunhouse, Curacoro, Kolor, and Kreizi Beauty.',
    'Developing social media content that translates marketing insights into engaging, audience-focused stories.'
  ],
  blocks: [
    {
      type: 'cards', title: 'Blog', ratio: '1200 / 630',
      items: [
        { image: 'blog-1.jpg', title: 'eCommerce homepage design', text: 'How a seasonal homepage helped a cookware brand convert 3.3x better.', cta: 'Read the article ↗',
          url: 'https://impmarketing.co/ecommerce-homepage-design-3-3x-conversion-rate-during-the-holiday-season/' },
        { image: 'blog-2.jpg', title: 'Shopify checkout', text: 'How fixing one payment barrier raised conversion rate 2.7x.', cta: 'Read the article ↗',
          url: 'https://impmarketing.co/shopify-checkout-case-study-how-we-increased-conversion-rate-2-7x/' },
        { image: 'blog-3.jpg', title: 'Product bundling', text: 'How a bundle built on customer insight took a beauty brand to nearly 3x AOV.', cta: 'Read the article ↗',
          url: 'https://impmarketing.co/product-bundling-case-y-how-we-turned-the-bundle-into-nearly-3x-aov/' }
      ]
    },
    {
      type: 'cards', title: 'Social media', ratio: '1080 / 1310',
      items: [
        { image: 'post-1.jpg', title: 'The CoScale roadmap', text: 'Five phases to scale a brand.', url: 'https://www.facebook.com/share/p/1DvET8xZdn/' },
        { image: 'post-2.jpg', title: 'CoScale for founders', text: 'Four reasons to stop doing it alone.', url: 'https://www.facebook.com/share/p/1AFzuKLEbn/' },
        { image: 'post-3.jpg', title: 'Curacoro on Pinterest', text: 'A client success featured by Pinterest.', url: 'https://www.facebook.com/share/p/1FY9gpp1cg/' }
      ]
    }
  ]
});
