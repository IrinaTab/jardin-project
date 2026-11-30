// src/pages/CoursePage/CoursePage.tsx

import React from 'react';
import './CoursePage.css';
import { PageType } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Icon } from '../../components/ui/Icon';
import { Seo } from '../../components/seo/Seo';

export interface CoursePageProps {
    onNavigate?: (page: PageType) => void;
}

export const CoursePage: React.FC<CoursePageProps> = () => {
    const { t } = useLanguage();

    const learnItems = [
        t.coursePage.learnItem1,
        t.coursePage.learnItem2,
        t.coursePage.learnItem3,
        t.coursePage.learnItem4,
        t.coursePage.learnItem5,
        t.coursePage.learnItem6,
    ];

    const formatItems = [
        t.coursePage.formatItem1,
        t.coursePage.formatItem2,
        t.coursePage.formatItem3,
        t.coursePage.formatItem4,
    ];

    return (
        <>
            <Seo pageKey="course" />

            <div className="course-page fade-in">
                {/* HERO */}
                <section className="section course-hero-section">
                    <div className="container">
                        <SectionHeader
                            as="h1"
                            badge={t.coursePage.badge}
                            title={t.coursePage.title}
                            subtitle={t.coursePage.subtitle}
                        />
                    </div>
                </section>

                {/* ВИДЕО + ОПИСАНИЕ */}
                <section className="section course-main-section">
                    <div className="container">
                        <div className="course-main-grid">

                            {/* Обертка сохранена для визуала */}
                            <div className="course-video" style={{ cursor: 'default' }}>
                                <div className="course-video__glow" aria-hidden />

                                {/* Постер (картинка) вместо видео */}
                                <img
                                    src="/videos/course-intro-poster.webp"
                                    alt={t.coursePage.videoComingSoon} // SEO: добавили alt из переводов
                                    className="course-video__img"
                                />

                                {/* Затемнение и текст по центру */}
                                <div className="course-video__placeholder">
                                    <p className="course-video__placeholder-text">
                                        {t.coursePage.videoComingSoon}
                                    </p>
                                </div>
                            </div>

                            {/* Описание курса */}
                            <div className="course-content">
                                <h3 className="course-content__heading">{t.coursePage.aboutCourseTitle}</h3>
                                <p>{t.coursePage.aboutCourseText1}</p>
                                <p>{t.coursePage.aboutCourseText2}</p>
                                <p>{t.coursePage.aboutCourseText3}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ЧЕМУ НАУЧИТЕСЬ */}
                <section className="section course-learn-section">
                    <div className="container">
                        <SectionHeader
                            badge={t.coursePage.programBadge}
                            title={t.coursePage.whatYouLearnTitle}
                        />
                        <div className="course-learn-card">
                            <ul className="course-learn-list">
                                {learnItems.map((item, idx) => (
                                    <li key={idx} className="course-learn-item">
                                        <span className="course-learn-item__check">
                                            <Icon name="check" size={18} />
                                        </span>
                                        <span className="course-learn-item__text">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* КАК ПРОХОДИТ ОБУЧЕНИЕ */}
                <section className="section course-format-section">
                    <div className="container">
                        <SectionHeader
                            badge={t.coursePage.formatBadge}
                            title={t.coursePage.formatTitle}
                        />
                        <div className="course-format-grid">
                            {formatItems.map((item, idx) => (
                                <div key={idx} className="course-format-item">
                                    <span className="course-format-item__num">{idx + 1}</span>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};