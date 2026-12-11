import { Helmet } from 'react-helmet-async';
import { SITE_CONFIG } from '@/data/site';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  ogImageAlt?: string;
  keywords?: string[];
  noindex?: boolean;
}

export default function SeoHead({
  title,
  description,
  canonicalPath,
  ogImage = '/images/cricket-collection.jpg',
  ogImageAlt,
  keywords,
  noindex = false,
}: SeoHeadProps) {
  const canonicalUrl = `${SITE_CONFIG.url}${canonicalPath}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.url}${ogImage}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={SITE_CONFIG.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={fullOgImage} />
      {ogImageAlt && <meta property="og:image:alt" content={ogImageAlt} />}
    </Helmet>
  );
}
