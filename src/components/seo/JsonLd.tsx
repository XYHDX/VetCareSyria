import { jsonLd } from '@/lib/seo';
import type { Lang } from '@/lib/i18n';

const JsonLd = ({ lang }: { lang: Lang }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
);

export default JsonLd;
