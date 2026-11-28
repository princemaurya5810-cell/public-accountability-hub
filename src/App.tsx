/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import '../static/styles.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import enDict from '../data/i18n/en.json';
import hiDict from '../data/i18n/hi.json';
import institutionsData from '../data/institutions.json';
import monthData from '../data/central/2026-07.json';
import {
  HeroSection,
  type SearchableMinistry,
} from './components/HeroSection.tsx';
import { SiteFooter } from './components/SiteFooter.tsx';
import {
  SiteHeader,
  type LanguageCode,
  type NavSectionId,
} from './components/SiteHeader.tsx';

const DICTIONARIES = {
  en: enDict,
  hi: hiDict,
} as const;

type MinistryMetricsRecord = Record<
  string,
  {
    group: 'A' | 'B';
    graiRank: number;
    graiScore: number;
  }
>;

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSectionId>('home');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const dict = DICTIONARIES[language];

  const searchableMinistries = useMemo<SearchableMinistry[]>(() => {
    const metricsMap = monthData.ministries as MinistryMetricsRecord;
    return institutionsData
      .map((institution) => {
        const metrics = metricsMap[institution.slug];
        return {
          id: institution.id,
          slug: institution.slug,
          name: institution.name,
          shortCode: institution.shortCode,
          group: institution.group as 'A' | 'B',
          graiRank: metrics?.graiRank ?? 0,
          graiScore: metrics?.graiScore ?? 0,
        };
      })
      .sort((a, b) => {
        if (a.group !== b.group) return a.group.localeCompare(b.group);
        return a.graiRank - b.graiRank;
      });
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleLanguageChange = (value: string) => {
    if (value === 'en' || value === 'hi') {
      setLanguage(value);
      return;
    }
    showToast(dict.lang.moreSoon);
  };

  const handleSelectNav = (nav: NavSectionId) => {
    setActiveNav(nav);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        labels={{
          siteName: dict.siteName,
          nav: {
            home: dict.nav.home,
            leaderboard: dict.nav.leaderboard,
            compare: dict.nav.compare,
            trends: dict.nav.trends,
            methodology: dict.nav.methodology,
            future: dict.nav.future,
          },
          langLabel: dict.lang.label,
        }}
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        language={language}
        onLanguageChange={handleLanguageChange}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((open) => !open)}
      />

      <main>
        <div className="container">
          <HeroSection
            labels={dict.hero}
            ministries={searchableMinistries}
            onSelectNav={handleSelectNav}
          />
        </div>
      </main>

      <SiteFooter
        labels={{
          disclaimer: dict.disclaimer,
          sourceLine: dict.sourceLine,
          links: {
            methodology: dict.nav.methodology,
            about: dict.nav.about,
            privacy: dict.nav.privacy,
            corrections: dict.nav.corrections,
            contact: dict.nav.contact,
          },
        }}
      />

      <div
        role="status"
        aria-live="polite"
        className={`toast${toastMessage ? ' show' : ''}`}
      >
        {toastMessage ?? ''}
      </div>
    </div>
  );
}
