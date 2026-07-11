'use client';

import { useMutation } from '@tanstack/react-query';
import { useRef, useState, type FormEvent } from 'react';
import { getErrorMessage, sendChatMessage } from '@/lib/api';
import { useLanguage } from '@/lib/language-context';
import type { ChatHistoryEntry, LocationInput } from '@/lib/types';

export function ChatWidget({ locationContext }: { locationContext: LocationInput }) {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatHistoryEntry[]>([]);
  const listRef = useRef<HTMLUListElement>(null);

  const mutation = useMutation({
    mutationFn: (message: string) =>
      sendChatMessage({
        message,
        language,
        recentHistory: messages.slice(-8),
        locationContext,
      }),
    onSuccess: (result) => {
      setMessages((prev) => [...prev, { role: 'assistant', content: result.reply }]);
      queueMicrotask(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight }));
    },
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);
    setInput('');
    mutation.mutate(trimmed);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-monsoon-500 px-5 py-3 text-sm font-semibold text-white shadow-floating transition hover:bg-monsoon-600"
        aria-haspopup="dialog"
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <path
            d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v6A2.5 2.5 0 0 1 14.5 14H9l-3.5 3v-3h-1A2.5 2.5 0 0 1 2 11.5v-6Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        {t.chatTitle}
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label={t.chatTitle}
      className="fixed bottom-5 right-5 flex h-[28rem] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-floating dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between bg-monsoon-500 px-4 py-3">
        <h2 className="text-sm font-semibold text-white">{t.chatTitle}</h2>
        <button
          onClick={() => setOpen(false)}
          aria-label="Close chat"
          className="rounded-full p-1 text-white/90 transition hover:bg-white/10 hover:text-white"
        >
          ✕
        </button>
      </div>

      <ul ref={listRef} className="flex-1 space-y-2 overflow-y-auto bg-slate-50 p-3 dark:bg-slate-950/40" aria-live="polite">
        {messages.length === 0 && (
          <li className="rounded-lg bg-white p-3 text-sm text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-400">
            {t.chatPlaceholder}
          </li>
        )}
        {messages.map((m, i) => (
          <li
            key={i}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm shadow-sm ${
              m.role === 'user'
                ? 'ml-auto rounded-br-sm bg-monsoon-500 text-white'
                : 'rounded-bl-sm bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100'
            }`}
          >
            {m.content}
          </li>
        ))}
        {mutation.isPending && (
          <li className="w-fit rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-xs text-slate-400 shadow-sm dark:bg-slate-800 dark:text-slate-500">
            {t.loading}
          </li>
        )}
        {mutation.isError && (
          <li role="alert" className="text-xs text-red-600 dark:text-red-400">
            {getErrorMessage(mutation.error, t.errorGeneric)}
          </li>
        )}
      </ul>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <label htmlFor="chat-input" className="sr-only">
          {t.chatPlaceholder}
        </label>
        <input
          id="chat-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatPlaceholder}
          maxLength={1000}
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition hover:border-monsoon-400 focus:outline-none focus:ring-2 focus:ring-monsoon-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-lg bg-monsoon-500 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-monsoon-600 disabled:opacity-50"
        >
          {t.send}
        </button>
      </form>
    </div>
  );
}
