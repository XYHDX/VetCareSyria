import HomePage from '@/components/pages/HomePage';
import JsonLd from '@/components/seo/JsonLd';

export default function Page() {
  return (
    <>
      <JsonLd lang="en" page="home" />
      <HomePage lang="en" />
    </>
  );
}
