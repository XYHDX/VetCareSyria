import { companyData } from '@/lib/seo';

export const dynamic = 'force-static';

/** Plain company facts for AI assistants; linked from /llms.txt. */
export const GET = () => Response.json(companyData());
