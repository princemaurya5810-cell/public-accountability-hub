import { Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { NavSectionId } from './SiteHeader.tsx';

export interface SearchableMinistry {
  id: number;
  slug: string;
  name: string;
  shortCode: string;
  group: 'A' | 'B';
  graiRank: number;
  graiScore: number;
}

export interface HeroLabels {
  kicker: string;
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  searchEmpty: string;
}

interface HeroSectionProps {
  labels: HeroLabels;
  ministries: SearchableMinistry[];
  onSelectNav: (nav: NavSectionId) => void;
}

export function HeroSection({
  labels,
  ministries,
  onSelectNav,
}: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!trimmedQuery) return [];
    return ministries
      .filter(
        (ministry) =>
          ministry.name.toLowerCase().includes(trimmedQuery) ||
          ministry.shortCode.toLowerCase().includes(trimmedQuery) ||
          ministry.slug.includes(trimmedQuery),
      )
      .slice(0, 10);
  }, [ministries, trimmedQuery]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const showResults = isOpen && trimmedQuery.length > 0;

  return (
    <section className="hero section-first">
      <p className="hero-kicker">{labels.kicker}</p>
      <h1 className="hero-title">{labels.title}</h1>
      <p className="hero-subtitle">{labels.subtitle}</p>

      <div ref={searchWrapRef} className="search-wrap">
        <Search
          className="search-icon"
          size={18}
          strokeWidth={2}
          aria-hidden="true"
        />
        <input
          id="hero-search"
          className="search-input"
          type="search"
          value={query}
          placeholder={labels.searchPlaceholder}
          autoComplete="off"
          aria-label="Search 90 Central Ministries"
          aria-expanded={showResults}
          aria-controls="hero-search-results"
          onFocus={() => {
            if (trimmedQuery.length > 0) setIsOpen(true);
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(event.target.value.trim().length > 0);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsOpen(false);
            }
          }}
        />

        <div
          id="hero-search-results"
          className={`search-results${showResults ? ' open' : ''}`}
          role="listbox"
        >
          {matches.length > 0 ? (
            matches.map((ministry) => (
              <a
                key={ministry.slug}
                href={`/ministry/${ministry.slug}/`}
                className="search-item"
                role="option"
                onClick={() => setIsOpen(false)}
              >
                <div>
                  <div className="search-item-name">{ministry.name}</div>
                  <div className="search-item-meta">
                    Group {ministry.group} · Rank #{ministry.graiRank} ·{' '}
                    {ministry.shortCode}
                  </div>
                </div>
                <span className="search-item-score">
                  {ministry.graiScore.toFixed(3)}
                </span>
              </a>
            ))
          ) : (
            <div className="search-item">
              <span className="tone-muted">{labels.searchEmpty}</span>
            </div>
          )}
        </div>
      </div>

      <div className="meta-line mt-4">
        <a
          href="/leaderboard/"
          className="font-semibold"
          onClick={(event) => {
            event.preventDefault();
            onSelectNav('leaderboard');
          }}
        >
          Browse all 90 Ministries →
        </a>
        <span className="meta-sep" aria-hidden="true">
          ·
        </span>
        <a
          href="/compare/?a=department-of-posts&b=ministry-of-railways"
          onClick={(event) => {
            event.preventDefault();
            onSelectNav('compare');
          }}
        >
          Compare Posts vs Railways →
        </a>
        <span className="meta-sep" aria-hidden="true">
          ·
        </span>
        <a
          href="/methodology/"
          onClick={(event) => {
            event.preventDefault();
            onSelectNav('methodology');
          }}
        >
          July 2026 Methodology Notes →
        </a>
      </div>
    </section>
  );
}
