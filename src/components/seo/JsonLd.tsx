import { jsonLd, type PageKey } from '@/lib/seo';
import type { Lang } from '@/lib/i18n';

// "<" is escaped so no value can ever close the script tag
const JsonLd = ({ lang, page }: { lang: Lang; page: PageKey }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang, page)).replace(/</g, '\\u003c') }} />
);

export default JsonLd;
