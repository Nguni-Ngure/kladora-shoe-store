import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, image, url }) {
  const fullTitle = title ? `${title} | Kladora` : 'Kladora — Where Style Meets Aura';
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content="website" />
    </Helmet>
  );
}