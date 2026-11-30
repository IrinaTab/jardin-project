import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../../context/LanguageContext';

export type SeoPageKey =
    | 'home'
    | 'gallery'
    | 'about'
    | 'contacts'
    | 'privacy'
    | 'calculator'
    | 'course';

export interface SeoProps {
    pageKey: SeoPageKey;
    imageUrl?: string;
    url?: string;
}

const SITE_URL = 'https://www.jardinhairs.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

export const Seo: React.FC<SeoProps> = ({
    pageKey,
    imageUrl = DEFAULT_OG_IMAGE,
    url = SITE_URL,
}) => {
    const { language, t } = useLanguage();

    const seoData = t.seo?.[pageKey];

    if (!seoData) {
        console.warn(`SEO data not found for pageKey: ${pageKey}`);
        return null;
    }

    const { title, description } = seoData;

    const currentUrl = pageKey === 'home' ? `${url}/` : `${url.replace(/\/$/, '')}/${pageKey}`;

    return (
        <Helmet>
            {/* Основные теги */}
            <title>{title}</title>
            <meta name="description" content={description} />

            {/* Open Graph (для соцсетей и мессенджеров) */}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Jardin Postiche Atelier" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={currentUrl} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:type" content="image/jpeg" />
            <meta property="og:image:alt" content="Jardin — премиальное постижерное ателье" />
            <meta
                property="og:locale"
                content={language === 'ru' ? 'ru_RU' : language === 'en' ? 'en_US' : 'es_ES'}
            />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />
            <meta name="twitter:image:alt" content="Jardin — премиальное постижерное ателье" />

            {/* Канонический URL (основная версия страницы) */}
            <link rel="canonical" href={currentUrl} />

            {/* Языковые альтернативы (hreflang) */}
            <link rel="alternate" hrefLang="ru" href={`${currentUrl}?lang=ru`} />
            <link rel="alternate" hrefLang="en" href={`${currentUrl}?lang=en`} />
            <link rel="alternate" hrefLang="es" href={`${currentUrl}?lang=es`} />
            <link rel="alternate" hrefLang="x-default" href={currentUrl} />
        </Helmet>
    );
};
