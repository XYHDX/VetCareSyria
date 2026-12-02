export type Partner = {
  id: string;
  name: string;
  website?: string;
  logo?: string;
  products: string[];
};

const allPartners: Partner[] = [
  {
    id: 'zenex',
    name: 'Zenex',
    website: 'https://zenexah.com',
    logo: '/images/partners/zenex.png',
    products: ['Stresroak premix', 'Stresroak liquid', 'Superliv liquid', 'AyucalD premix', 'Ayucal liquid']
  },
  {
    id: 'anpario',
    name: 'Anpario',
    website: 'https://www.anpario.com',
    logo: '/images/partners/anpario.png',
    products: ['Anpro UB', 'Anpro', 'Salgard liquid', 'Genex poultry', 'Zetox', 'Orego stim powder', 'Orego stim liquid']
  },
  {
    id: 'boehringer-ingelheim',
    name: 'Boehringer Ingelheim',
    website: 'https://www.boehringer-ingelheim.com/animal-health',
    logo: '/images/partners/bi.png',
    products: ['Gallivac IB88 NEO (DS 1000)', 'Gallivac IB88 NEO (DS 2000)', 'Bioral H120 NEO', 'Gallimune H9+ND']
  },
  {
    id: 'msd-animal-health',
    name: 'MSD Animal Health',
    website: 'https://www.msd-animal-health-me.com/',
    logo: '/images/partners/msd.png',
    products: [
      'Cobactan LC',
      'Cobactan 2.5%',
      'Chronogest CR',
      'Receptal',
      'Folligon + Diluent 5 ml',
      'Nobivac DHPPi',
      'Nobivac Lepto',
      'Nafpenzal DC',
      'Metricure',
      'Chorulon + Diluent 5 ml',
      'Mastijet Fort',
      'Nobivac Tricat Trio vaccine',
      'Nobivac Rabies vaccine'
    ]
  },
  {
    id: 'sanzyme',
    name: 'Sanzyme',
    website: 'https://www.sanzymebiologics.com',
    logo: '/images/partners/sanzyme.png',
    products: ['Sporich Total 8B', 'Prome Max 8B']
  },
  {
    id: 'alestesharia',
    name: 'Alestesharia for Poultry & Feed',
    website: 'https://www.alestesharia.com.jo',
    logo: '/images/partners/alestesharia.png',
    products: ['Layer Production Premix 1.5%', 'Breeder Production Premix', 'Broiler Starter Premix', 'Broiler Grower Premix 2.5%']
  },
  {
    id: 'vemo',
    name: 'Vemo',
    website: 'https://vemo-feedadditives.com/en',
    logo: '/images/partners/vemo.png',
    products: ['Vemozyme P', 'Vemozyme R', 'Vemozyme 50F', 'Vemozyme 50', 'Vemozyme F5000 NTP']
  }
];

/** Sorted by number of products, most first (ties keep their original order). */
export const partners: Partner[] = [...allPartners].sort((a, b) => b.products.length - a.products.length);
