import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, MessageSquareText, Send, X } from 'lucide-react';
import type {
  AppView,
  CompiledMinistry,
  LangCode,
  ManifestData,
  NationalSnapshot,
} from '../types/data';
import type { TranslationDictionary } from '../i18n/translations';
import {
  queryDataGuideWithOptionalAi,
  type GuideAction,
  type GuideResponse,
} from '../lib/localGuideEngine';

interface ChatItem {
  id: string;
  role: 'user' | 'guide';
  text: string;
  response?: GuideResponse;
}

interface AskDataGuideProps {
  open: boolean;
  initialPrompt?: string;
  onOpenChange: (open: boolean) => void;
  lang: LangCode;
  t: TranslationDictionary;
  ministries: CompiledMinistry[];
  national: NationalSnapshot;
  manifest: ManifestData;
  onNavigate: (view: AppView, opts?: { slug?: string; compareSlugs?: [string, string] }) => void;
}

export const AskDataGuide: React.FC<AskDataGuideProps> = ({
  open,
  initialPrompt,
  onOpenChange,
  lang,
  t,
  ministries,
  national,
  manifest,
  onNavigate,
}) => {
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lastSeedRef = useRef<string>('');

  const submitQuery = async (raw: string) => {
    const q = raw.trim();
    if (!q || busy) return;
    setInput('');
    setBusy(true);

    const userMsg: ChatItem = { id: `u-${Date.now()}`, role: 'user', text: q };
    setMessages((prev) => [...prev, userMsg]);

    const res = await queryDataGuideWithOptionalAi(q, ministries, national, manifest, lang);
    const guideMsg: ChatItem = {
      id: `g-${Date.now() + 1}`,
      role: 'guide',
      text: res.answer,
      response: res,
    };
    setMessages((prev) => [...prev, guideMsg]);
    setBusy(false);
  };

  useEffect(() => {
    if (open && initialPrompt && initialPrompt !== lastSeedRef.current) {
      lastSeedRef.current = initialPrompt;
      void submitQuery(initialPrompt);
    }
  }, [open, initialPrompt]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const handleAction = (action: GuideAction) => {
    if (action.type === 'external' && action.url) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (action.type === 'navigate' && action.view) {
      onOpenChange(false);
      onNavigate(action.view, {
        slug: action.slug,
        compareSlugs: action.compareSlugs,
      });
    }
  };

  return (
    <>
      {/*
        Floating Trigger — Strictly elevated above Netlify's bottom-right badge:
        bottom: 76px; right: 16px on mobile; bottom: 72px; right: 24px on desktop; z-40.
      */}
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label={t.guide.fabLabel}
          className="fixed bottom-[76px] right-4 sm:bottom-[72px] sm:right-6 z-40 inline-flex items-center gap-2 px-3.5 sm:px-4 min-h-[44px] rounded-full bg-[#F59E0B] text-[#09090B] font-semibold text-xs sm:text-sm border border-[#D97706] shadow-lg hover:bg-[#D97706] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <MessageSquareText className="w-4 h-4 shrink-0" />
          <span>{t.guide.fabLabel}</span>
        </button>
      )}

      {/* Responsive Drawer Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.guide.title}
          className="fixed inset-x-3 bottom-3 sm:inset-auto sm:bottom-[72px] sm:right-6 z-50 sm:w-[420px] max-h-[82vh] flex flex-col rounded-lg bg-[#141417] border border-[#27272A] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#09090B] border-b border-[#27272A] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-[#FAFAFA] flex items-center gap-2">
                <MessageSquareText className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span className="truncate">{t.guide.title}</span>
              </h3>
              <p className="text-[11px] font-mono text-[#A1A1AA] truncate mt-0.5">
                {t.guide.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label={t.common.close}
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#141417]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#09090B]/50">
            <div className="p-3 rounded-md bg-[#141417] border border-[#27272A] text-xs text-[#E4E4E7] leading-relaxed">
              {t.guide.welcome}
            </div>

            {/* Quick Prompt Chips */}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5">
                {t.guide.prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void submitQuery(prompt)}
                    className="px-3 min-h-[36px] rounded-md bg-[#141417] border border-[#27272A] text-xs text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.role === 'user'
                    ? 'ml-8 p-3 rounded-md bg-[#F59E0B] text-[#09090B] text-xs font-medium'
                    : 'mr-2 p-3.5 rounded-md bg-[#141417] border border-[#27272A] text-xs text-[#FAFAFA] space-y-2.5'
                }
              >
                <p className="leading-relaxed">{m.text}</p>

                {m.response && m.response.bullets.length > 0 && (
                  <ul className="space-y-1.5 text-[#D4D4D8] list-disc pl-4">
                    {m.response.bullets.map((b, i) => (
                      <li key={i} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}

                {m.response && m.response.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {m.response.actions.map((act, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAction(act)}
                        className="inline-flex items-center gap-1.5 px-2.5 min-h-[34px] rounded bg-[#09090B] border border-[#F59E0B]/60 text-[11px] font-medium text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#09090B] transition-colors"
                      >
                        <span>{act.label}</span>
                        {act.type === 'external' ? (
                          <ExternalLink className="w-3 h-3" />
                        ) : (
                          <ArrowRight className="w-3 h-3" />
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {m.response && (
                  <div className="pt-2 border-t border-[#27272A] flex items-center justify-between gap-2 text-[10px] font-mono text-[#71717A]">
                    <span className="truncate">{m.response.citation}</span>
                    <span className="shrink-0 text-[#A1A1AA]">
                      {m.response.mode === 'ai' ? t.guide.badgeAi : t.guide.badgeLocal}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submitQuery(input);
            }}
            className="p-3 bg-[#09090B] border-t border-[#27272A] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.guide.placeholder}
              className="flex-1 min-h-[44px] rounded-md bg-[#141417] border border-[#27272A] px-3 text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#F59E0B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md bg-[#F59E0B] text-[#09090B] text-xs font-semibold hover:bg-[#D97706] disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.guide.send}</span>
            </button>
          </form>
        </div>
      )}
    </>
  );
};
