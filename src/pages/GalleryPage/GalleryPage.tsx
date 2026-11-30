import React from 'react';
import './GalleryPage.css';
import { PageType } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { GallerySection } from '../../components/sections/Gallery';
import { SocialSubscribeBanner } from '../../components/sections/SocialSubscribeBanner';
import { CTABanner } from '../../components/sections/CTA';
import { Seo } from '../../components/seo/Seo';

export interface GalleryPageProps {
  onNavigate: (page: PageType) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { openRequestModal } = useModal();

  return (
    <>
      <Seo pageKey="gallery" />
      <div className="gallery-page fade-in">
        <div className="gallery-page__intro">
          <div className="container">
            <p className="gallery-page__label">
              {t.galleryPage.label}
            </p>
          </div>
        </div>

        <GallerySection isPreview={false} />

        <div className="section">
          <SocialSubscribeBanner />
        </div>

        <CTABanner
          onOrderClick={() => onNavigate('calculator')}
          onContactClick={() => openRequestModal(t.contacts.formTitle, 'question')}
        />
      </div>
    </>
  );
};