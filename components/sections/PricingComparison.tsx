'use client';

import { Fragment, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Minus, Sparkles } from 'lucide-react';
import { useHeroTheme } from '@/lib/hero-theme';
import {
  comparisonGroups,
  plans,
  type ComparisonRow,
  type FeatureValue,
  type PlanId,
} from '@/lib/plans';

const planIds: PlanId[] = ['basic', 'pro', 'enterprise'];

/** Una fila es "diferencia" si los tres planes no dan exactamente lo mismo. */
function isDifference(row: ComparisonRow) {
  const [a, b, c] = planIds.map((id) => row.values[id]);
  return !(a === b && b === c);
}

function Cell({ value, emphasis }: { value: FeatureValue; emphasis: boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center" aria-label="Incluido">
        <span
          className="flex h-6 w-6 items-center justify-center rounded-full"
          style={{
            background: emphasis ? 'rgba(84,197,197,0.22)' : 'rgba(84,197,197,0.12)',
            border: `1px solid ${emphasis ? 'rgba(84,197,197,0.5)' : 'rgba(84,197,197,0.26)'}`,
          }}
        >
          <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />
        </span>
      </span>
    );
  }

  if (value === false) {
    return (
      <span
        className="inline-flex items-center justify-center text-muted-foreground/45"
        aria-label="No incluido"
      >
        <Minus className="h-4 w-4" strokeWidth={2.5} />
      </span>
    );
  }

  return (
    <span
      className="text-[13.5px] font-semibold leading-tight"
      style={{ color: emphasis ? '#2A9090' : undefined }}
    >
      {value}
    </span>
  );
}

export default function PricingComparison() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';
  const [onlyDiff, setOnlyDiff] = useState(false);

  const groups = useMemo(
    () =>
      comparisonGroups
        .map((group) => ({
          ...group,
          rows: onlyDiff ? group.rows.filter(isDifference) : group.rows,
        }))
        .filter((group) => group.rows.length > 0),
    [onlyDiff]
  );

  const headerBg = dark ? '#0A1F2E' : '#FFFFFF';
  const stickyBg = dark ? '#0A1F2E' : '#FFFFFF';
  const borderColor = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="mx-auto mt-24 max-w-5xl"
      id="comparar-planes"
    >
      {/* ── Encabezado + filtro ──────────────────────────────────── */}
      <div className="mb-8 flex flex-col items-center gap-5 text-center">
        <div>
          <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
            Compara los planes{' '}
            <em className="font-serif italic text-primary">lado a lado</em>
          </h3>
          <p className="mt-2 text-base text-muted-foreground">
            Todo lo que incluye cada plan, módulo por módulo.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-full p-1"
          style={{
            background: dark ? 'rgba(14,45,62,0.7)' : 'rgba(234,247,245,0.8)',
            border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(84,197,197,0.18)',
          }}
        >
          {[
            { label: 'Todo', value: false },
            { label: 'Solo diferencias', value: true },
          ].map((option) => {
            const active = onlyDiff === option.value;
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => setOnlyDiff(option.value)}
                aria-pressed={active}
                className="rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-300"
                style={{
                  background: active ? (dark ? 'rgba(84,197,197,0.15)' : '#ffffff') : 'transparent',
                  color: active
                    ? dark
                      ? '#7FD8D8'
                      : '#0A1F2E'
                    : dark
                    ? 'rgba(255,255,255,0.4)'
                    : '#8DA4B0',
                  boxShadow: active
                    ? dark
                      ? '0 2px 8px rgba(0,0,0,0.3)'
                      : '0 2px 8px rgba(10,31,46,0.08)'
                    : 'none',
                }}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Tabla ────────────────────────────────────────────────── */}
      <div
        className="overflow-hidden rounded-[22px]"
        style={{ border: `1px solid ${borderColor}`, background: headerBg }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">
              Comparación de los planes Basic, Pro y Enterprise de Zensya
            </caption>

            <thead>
              <tr>
                <th
                  scope="col"
                  className="sticky left-0 z-20 px-5 py-5 align-bottom text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground"
                  style={{ background: stickyBg, minWidth: 240 }}
                >
                  Módulo
                </th>
                {plans.map((plan) => {
                  const pop = !!plan.popular;
                  return (
                    <th
                      key={plan.id}
                      scope="col"
                      className="px-4 py-5 text-center align-bottom"
                      style={{
                        background: pop ? 'rgba(84,197,197,0.07)' : 'transparent',
                        minWidth: 132,
                      }}
                    >
                      {pop && (
                        <span className="mb-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em]"
                          style={{ background: 'rgba(84,197,197,0.18)', color: '#2A9090' }}
                        >
                          <Sparkles className="h-2.5 w-2.5" strokeWidth={3} />
                          Popular
                        </span>
                      )}
                      <span className="block text-base font-bold">{plan.name}</span>
                      <span className="mt-1 block text-[11px] font-medium leading-tight text-muted-foreground">
                        {plan.bestFor}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {groups.map((group) => (
                <Fragment key={group.group}>
                  {/* Cabecera de grupo */}
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={4}
                      className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-[0.14em] text-primary"
                      style={{
                        background: dark ? 'rgba(84,197,197,0.07)' : 'rgba(84,197,197,0.055)',
                        borderTop: `1px solid ${borderColor}`,
                      }}
                    >
                      {group.group}
                    </th>
                  </tr>

                  {group.rows.map((row) => (
                    <tr key={`${group.group}-${row.label}`}>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 px-5 py-4 text-left font-normal"
                        style={{
                          background: stickyBg,
                          borderTop: `1px solid ${borderColor}`,
                        }}
                      >
                        <span className="block text-sm font-medium">{row.label}</span>
                        {row.hint && (
                          <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                            {row.hint}
                          </span>
                        )}
                      </th>

                      {planIds.map((planId) => {
                        const pop = planId === 'pro';
                        return (
                          <td
                            key={planId}
                            className="px-4 py-4 text-center"
                            style={{
                              background: pop ? 'rgba(84,197,197,0.055)' : 'transparent',
                              borderTop: `1px solid ${borderColor}`,
                            }}
                          >
                            <Cell value={row.values[planId]} emphasis={pop} />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground md:hidden">
        Desliza la tabla horizontalmente para ver los tres planes.
      </p>
    </motion.div>
  );
}
