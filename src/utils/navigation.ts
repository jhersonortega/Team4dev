const navBarLinks = [
  { name: 'Inicio', url: '/' },
  { name: 'Portafolio', url: '/products' },
  { name: 'Servicios', url: '/services' },
  { name: 'Blog', url: '/blog' },
  { name: 'Contacto', url: '/contact' },
];

const footerLinks = [
  {
    section: 'Servicios',
    links: [
      { name: 'Desarrollo Web', url: '/services' },
      { name: 'Apps Móviles', url: '/services' },
      { name: 'Soluciones Cloud', url: '/services' },
      { name: 'Diseño UX/UI', url: '/services' },
    ],
  },
  {
    section: 'Empresa',
    links: [
      { name: 'Sobre nosotros', url: '/about' },
      { name: 'Blog', url: '/blog' },
      { name: 'Portafolio', url: '/products' },
      { name: 'Contacto', url: '/contact' },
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
