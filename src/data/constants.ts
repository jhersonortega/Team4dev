import ogImageSrc from '@images/social.png';

export const SITE = {
  title: 'Team4Dev',
  tagline: 'Innovación Digital de Alto Impacto',
  description:
    'Team4Dev transforma ideas en productos digitales revolucionarios. Desarrollo web, aplicaciones móviles, diseño UX/UI y soluciones cloud con tecnología de vanguardia. Potencia tu negocio con nuestras soluciones digitales profesionales.',
  description_short:
    'Agencia digital especializada en desarrollo web, apps móviles y soluciones cloud de alto rendimiento.',
  url: 'https://team4dev.com',
  author: 'Team4Dev',
};

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    inLanguage: 'es-ES',
    '@id': SITE.url,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    isPartOf: {
      '@type': 'WebSite',
      url: SITE.url,
      name: SITE.title,
      description: SITE.description,
    },
  },
};

export const OG = {
  locale: 'es_ES',
  type: 'website',
  url: SITE.url,
  title: `${SITE.title}: Desarrollo Web y Soluciones Digitales de Alto Impacto`,
  description:
    'Team4Dev ofrece desarrollo web profesional, aplicaciones móviles, diseño UX/UI y soluciones cloud. Empresas innovadoras confían en nosotros por nuestra calidad, velocidad y fiabilidad. Transformamos tu negocio con tecnología de vanguardia.',
  image: ogImageSrc,
};

export const partnersData = [
  {
    icon: `<svg class="mx-auto h-8 w-auto sm:mx-0 lg:h-10" viewBox="0 0 120 40">
      <rect width="120" height="40" rx="6" fill="#1e293b"/>
      <text x="60" y="25" text-anchor="middle" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="13" font-weight="600">TechNova</text>
    </svg>`,
    name: 'TechNova',
    href: '#',
  },
  {
    icon: `<svg class="mx-auto h-8 w-auto sm:mx-0 lg:h-10" viewBox="0 0 120 40">
      <rect width="120" height="40" rx="6" fill="#1e293b"/>
      <text x="60" y="25" text-anchor="middle" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="13" font-weight="600">CloudPeak</text>
    </svg>`,
    name: 'CloudPeak',
    href: '#',
  },
  {
    icon: `<svg class="mx-auto h-8 w-auto sm:mx-0 lg:h-10" viewBox="0 0 120 40">
      <rect width="120" height="40" rx="6" fill="#1e293b"/>
      <text x="60" y="25" text-anchor="middle" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="13" font-weight="600">DataForge</text>
    </svg>`,
    name: 'DataForge',
    href: '#',
  },
  {
    icon: `<svg class="mx-auto h-8 w-auto sm:mx-0 lg:h-10" viewBox="0 0 120 40">
      <rect width="120" height="40" rx="6" fill="#1e293b"/>
      <text x="60" y="25" text-anchor="middle" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="13" font-weight="600">WebCraft</text>
    </svg>`,
    name: 'WebCraft',
    href: '#',
  },
];
