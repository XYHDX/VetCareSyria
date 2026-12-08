export interface Contact {
  email: string;
  emailSecondary?: string;
  phone?: string;
  phoneAlt?: string;
  phoneTechnical?: string;
  fax?: string;
  location?: string;
  poBox?: string;
  website?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  whatsappUrl?: string;
  socialHandle?: string;
  showContactForm: boolean;
  emailNotifications: boolean;
}

export const defaultContactData: Contact = {
  email: 'vetcaresyria@gmail.com',
  phone: '00963-11-5852338',
  phoneAlt: '00963-11-5852339',
  phoneTechnical: '00963-944-254816',
  fax: '00963-11-5852340',
  location:
    'Syria, Damascus suburb, Adra industrial city, chemical zone, building No 710',
  poBox: '8446, Damascus, Syria',
  website: 'www.vetcaresyria.com',
  linkedinUrl: '',
  facebookUrl: 'https://www.facebook.com/vetcaresyria',
  instagramUrl: 'https://www.instagram.com/vetcaresyria',
  twitterUrl: 'https://x.com/vetcaresyria',
  whatsappUrl: '',
  socialHandle: '@vetcaresyria',
  showContactForm: true,
  emailNotifications: true
};
