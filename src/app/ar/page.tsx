import HomePage from '@/components/pages/HomePage';
import JsonLd from '@/components/seo/JsonLd';

export default function Page() {
  return (
    <>
      <JsonLd lang="ar" page="home" />
      <HomePage lang="ar" />
    </>
  );
}
