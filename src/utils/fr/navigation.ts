const navBarLinks = [
  { name: 'Accueil', url: '/fr' },
  { name: 'Portfolio', url: '/fr/products' },
  { name: 'Services', url: '/fr/services' },
  { name: 'Blog', url: '/fr/blog' },
  { name: 'Contact', url: '/fr/contact' },
];

const footerLinks = [
  {
    section: 'Services',
    links: [
      { name: 'Développement Web', url: '/fr/services' },
      { name: 'Applications Mobiles', url: '/fr/services' },
      { name: 'Solutions Cloud', url: '/fr/services' },
      { name: 'Design UX/UI', url: '/fr/services' },
    ],
  },
  {
    section: 'Société',
    links: [
      { name: 'À propos', url: '/fr/about' },
      { name: 'Blog', url: '/fr/blog' },
      { name: 'Portfolio', url: '/fr/products' },
      { name: 'Contact', url: '/fr/contact' },
    ],
  },
];

const socialLinks = {
  facebook: 'https://facebook.com/team4dev',
  x: 'https://twitter.com/team4dev',
  github: 'https://github.com/Team4Dev',
  google: 'https://google.com/',
  slack: 'https://slack.com/',
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};
