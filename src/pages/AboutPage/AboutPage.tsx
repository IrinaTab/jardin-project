// src/pages/AboutPage/AboutPage.tsx

import React, { useState, useMemo } from 'react';
import './AboutPage.css';
import { PageType, GalleryItem, VideoItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { CTABanner } from '../../components/sections/CTA';
import { SocialSubscribeBanner } from '../../components/sections/SocialSubscribeBanner';
import { Icon } from '../../components/ui/Icon';
import { Seo } from '../../components/seo/Seo';

export interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { openPhotoModal, openVideoModal, openRequestModal } = useModal();

  const [photoError, setPhotoError] = useState(false);

  /**
   * Фото мастерской — открывается в PhotoModal по клику.
   */
  const atelierPhoto: GalleryItem = useMemo(
    () => ({
      id: 'atelier-photo',
      imageUrl: '/images/atelier.webp',
      category: 'custom',
      title: {
        ru: t.aboutPage.atelierPhotoTitle,
        en: t.aboutPage.atelierPhotoTitle,
        es: t.aboutPage.atelierPhotoTitle,
      },
      description: {
        ru: t.aboutPage.atelierPhotoDesc,
        en: t.aboutPage.atelierPhotoDesc,
        es: t.aboutPage.atelierPhotoDesc,
      },
      hideOrderButton: true,
    }),
    [t.aboutPage]
  );

  /**
   * Видео процесса — открывается в VideoModal по клику.
   */
  const processVideo: VideoItem = useMemo(
    () => ({
      id: 'atelier-process-video',
      videoUrl: '/videos/atelier-process.mp4',
      posterUrl: '/videos/atelier-process-poster.webp',
      title: {
        ru: t.aboutPage.processVideoTitle,
        en: t.aboutPage.processVideoTitle,
        es: t.aboutPage.processVideoTitle,
      },
      description: {
        ru: t.aboutPage.processVideoDesc,
        en: t.aboutPage.processVideoDesc,
        es: t.aboutPage.processVideoDesc,
      },
    }),
    [t.aboutPage]
  );

  /**
   * Фото «Детали работы» — открывается в PhotoModal по клику.
   */
  const detailsPhoto: GalleryItem = useMemo(
    () => ({
      id: 'atelier-details-photo',
      imageUrl: '/images/atelier-details.webp',
      category: 'custom',
      title: {
        ru: t.aboutPage.detailsPhotoTitle,
        en: t.aboutPage.detailsPhotoTitle,
        es: t.aboutPage.detailsPhotoTitle,
      },
      description: {
        ru: t.aboutPage.detailsPhotoDesc,
        en: t.aboutPage.detailsPhotoDesc,
        es: t.aboutPage.detailsPhotoDesc,
      },
      hideOrderButton: true,
    }),
    [t.aboutPage]
  );

  const handleOpenAtelierPhoto = () => openPhotoModal(atelierPhoto);
  const handleOpenProcessVideo = () => openVideoModal(processVideo);
  const handleOpenDetailsPhoto = () => openPhotoModal(detailsPhoto);

  return (
    <>
      <Seo pageKey="about" />

      <div className="about-page fade-in">
        {/* ============================================
          HERO + ОСНОВНОЙ КОНТЕНТ
          ============================================ */}
        <section className="section about-main-section">
          <div className="container">
            <div className="about-hero">
              <SectionHeader
                badge={t.aboutPage.badge}
                title={t.aboutPage.title}
                subtitle={t.aboutPage.subtitle}
              />
            </div>

            <div className="about-main-grid">
              {/* ЛЕВАЯ КОЛОНКА — фото мастера + блок подписки */}
              <div className="about-left-col">
                <div className="about-photo">
                  <div className="about-photo__glow" aria-hidden />
                  {!photoError ? (
                    <img
                      src="/images/master.webp"
                      alt={t.aboutPage.heading}
                      className="about-photo__img"
                      loading="lazy"
                      decoding="async"
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    <div className="about-photo__placeholder">
                      <span>Фото мастера</span>
                      <span className="about-photo__placeholder-hint">
                        /images/master.webp
                      </span>
                    </div>
                  )}
                </div>

                <SocialSubscribeBanner />
              </div>

              {/* ПРАВАЯ КОЛОНКА — заголовок, стандарты, текст */}
              <div className="about-content">
                <h3 className="about-content__heading">
                  {t.aboutPage.heading}
                </h3>

                <div className="about-standards-card">
                  <h4 className="about-standards-card__title">
                    {t.aboutPage.standardsTitle}
                  </h4>
                  <div className="about-standards-card__list">
                    <div className="about-standards-card__item">
                      <strong>{t.aboutPage.standard1Label}</strong>
                      <span>{t.aboutPage.standard1}</span>
                    </div>
                    <div className="about-standards-card__item">
                      <strong>{t.aboutPage.standard2Label}</strong>
                      <span>{t.aboutPage.standard2}</span>
                    </div>
                    <div className="about-standards-card__item">
                      <strong>{t.aboutPage.standard3Label}</strong>
                      <span>{t.aboutPage.standard3}</span>
                    </div>
                  </div>
                </div>

                <div className="about-content__text">
                  <p>{t.aboutPage.p1}</p>
                  <p>{t.aboutPage.p2}</p>
                  <p>{t.aboutPage.p3}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
          ЦЕННОСТИ
          ============================================ */}
        <section className="section about-values-section">
          <div className="container">
            <div className="about-values-list">
              <div className="about-value-item">
                <h4>{t.aboutPage.value1Title}</h4>
                <p>{t.aboutPage.value1Text}</p>
              </div>
              <div className="about-value-item">
                <h4>{t.aboutPage.value2Title}</h4>
                <p>{t.aboutPage.value2Text}</p>
              </div>
              <div className="about-value-item">
                <h4>{t.aboutPage.value3Title}</h4>
                <p>{t.aboutPage.value3Text}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
          МАСТЕРСКАЯ — фото мастерской, видео, детали
          ============================================ */}
        <section className="section about-showcase-section">
          <div className="container">
            <SectionHeader
              badge={t.aboutPage.showcaseBadge}
              title={t.aboutPage.showcaseTitle}
              subtitle={t.aboutPage.showcaseSubtitle}
            />

            <div className="about-showcase__grid">
              {/* 1. Фото мастерской */}
              <div
                className="about-showcase__photo"
                onClick={handleOpenAtelierPhoto}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenAtelierPhoto();
                  }
                }}
                aria-label={t.gallery.zoomPhoto}
              >
                <div className="about-showcase__photo-glow" aria-hidden />
                <img
                  src="/images/atelier.webp"
                  alt={t.aboutPage.showcase1}
                  className="about-showcase__photo-img"
                  loading="lazy"
                  decoding="async"
                />
                <button
                  type="button"
                  className="about-showcase__zoom-btn"
                  aria-label={t.gallery.zoomPhoto}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenAtelierPhoto();
                  }}
                >
                  <Icon name="zoom" size={16} />
                </button>
                <div className="about-showcase__photo-caption">
                  {t.aboutPage.showcase1}
                </div>
              </div>

              {/* 2. Видео процесса */}
              <div
                className="about-showcase__photo"
                onClick={handleOpenProcessVideo}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenProcessVideo();
                  }
                }}
                aria-label={t.aboutPage.showcase2}
              >
                <div className="about-showcase__photo-glow" aria-hidden />
                <video
                  className="about-showcase__photo-img"
                  src="/videos/atelier-process.mp4"
                  poster="/videos/atelier-process-poster.webp"
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden
                />
                <div className="about-showcase__play-btn" aria-hidden>
                  <Icon name="play" size={28} />
                </div>
                <div className="about-showcase__photo-caption">
                  {t.aboutPage.showcase2}
                </div>
              </div>

              {/* 3. Фото деталей работы */}
              <div
                className="about-showcase__photo"
                onClick={handleOpenDetailsPhoto}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenDetailsPhoto();
                  }
                }}
                aria-label={t.gallery.zoomPhoto}
              >
                <div className="about-showcase__photo-glow" aria-hidden />
                <img
                  src="/images/atelier-details.webp"
                  alt={t.aboutPage.showcase3}
                  className="about-showcase__photo-img"
                  loading="lazy"
                  decoding="async"
                />
                <button
                  type="button"
                  className="about-showcase__zoom-btn"
                  aria-label={t.gallery.zoomPhoto}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenDetailsPhoto();
                  }}
                >
                  <Icon name="zoom" size={16} />
                </button>
                <div className="about-showcase__photo-caption">
                  {t.aboutPage.showcase3}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTABanner
          onOrderClick={() => onNavigate('calculator')}
          onContactClick={() => openRequestModal(t.contacts.formTitle, 'question')}
        />
      </div>
    </>
  );
};