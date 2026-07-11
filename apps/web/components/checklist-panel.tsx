'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { loadChecklistState, saveChecklistState } from '@/lib/storage';
import type { ChecklistItem } from '@/lib/types';

const PRIORITY_ORDER: Record<ChecklistItem['priority'], number> = { high: 0, medium: 1, low: 2 };

export function ChecklistPanel({ planId, items }: { planId: string; items: ChecklistItem[] }) {
  const { t } = useLanguage();
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setChecked(loadChecklistState(planId));
  }, [planId]);

  const grouped = useMemo(() => {
    const byCategory = new Map<string, ChecklistItem[]>();
    for (const item of [...items].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority])) {
      const list = byCategory.get(item.category) ?? [];
      list.push(item);
      byCategory.set(item.category, list);
    }
    return byCategory;
  }, [items]);

  const completedCount = items.filter((item) => checked[item.item]).length;

  function toggle(itemKey: string) {
    const next = { ...checked, [itemKey]: !checked[itemKey] };
    setChecked(next);
    saveChecklistState(planId, next);
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-800 dark:text-slate-200">{t.checklistTitle}</span>
        <span className="font-medium text-slate-500 dark:text-slate-400">
          {completedCount}/{items.length} {t.progressLabel}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={completedCount}
        aria-valuemin={0}
        aria-valuemax={items.length}
        className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
      >
        <div
          className="h-full rounded-full bg-monsoon-500 transition-[width]"
          style={{ width: `${items.length ? (completedCount / items.length) * 100 : 0}%` }}
        />
      </div>

      {Array.from(grouped.entries()).map(([category, categoryItems]) => (
        <fieldset key={category} className="mb-4">
          <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {category}
          </legend>
          <ul className="space-y-1.5">
            {categoryItems.map((item) => (
              <li
                key={item.item}
                className="flex items-start gap-3 rounded-lg px-2 py-1.5 transition hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <input
                  id={`checklist-${planId}-${item.item}`}
                  type="checkbox"
                  checked={!!checked[item.item]}
                  onChange={() => toggle(item.item)}
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-monsoon-500 focus:ring-monsoon-500 dark:border-slate-600 dark:bg-slate-800"
                />
                <label
                  htmlFor={`checklist-${planId}-${item.item}`}
                  className={`text-sm ${checked[item.item] ? 'text-slate-400 line-through dark:text-slate-500' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  {item.item}
                  {item.priority === 'high' && (
                    <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-950 dark:text-red-300">
                      {item.priority}
                    </span>
                  )}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}
