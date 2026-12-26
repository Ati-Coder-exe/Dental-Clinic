import { useState } from 'react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import {
  FEE_SCHEDULE,
  INSURANCE_PARTNERS,
  TREATMENT_PACKAGES,
} from '../data/clinicData';

interface PricingSectionProps {
  onSelectPackage: (serviceId: string, packageName: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [pricingMode, setPricingMode] = useState<'standard' | 'plan'>('standard');

  return (
    <section
      id="pricing"
      className="border-b border-[#D5E3F0] bg-white py-16 lg:py-24 dark:border-[#1E3A5F] dark:bg-[#0A182D]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#2B7CB3] dark:text-[#68B8EA]">
              Transparent Pricing & Packages
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-[#F1F6FB]">
              Clear treatment costs before you sit in the chair.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
              Compare standard self-pay fees with our in-house Harbor Care membership rates. All
              major PPO insurance plans are also filed electronically on your behalf.
            </p>
          </div>

          <div
            role="group"
            aria-label="Toggle fee schedule view"
            className="inline-flex self-start rounded-lg bg-[#EAF3FB] p-1 md:self-auto dark:bg-[#112B4F]"
          >
            <button
              type="button"
              onClick={() => setPricingMode('standard')}
              aria-pressed={pricingMode === 'standard'}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                pricingMode === 'standard'
                  ? 'bg-white text-[#0B1F3A] shadow-sm dark:bg-[#68B8EA] dark:text-[#071324]'
                  : 'text-[#475D75] hover:text-[#0B1F3A] dark:text-[#B0C6DE] dark:hover:text-white'
              }`}
            >
              Standard Fees
            </button>
            <button
              type="button"
              onClick={() => setPricingMode('plan')}
              aria-pressed={pricingMode === 'plan'}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                pricingMode === 'plan'
                  ? 'bg-white text-[#0B1F3A] shadow-sm dark:bg-[#68B8EA] dark:text-[#071324]'
                  : 'text-[#475D75] hover:text-[#0B1F3A] dark:text-[#B0C6DE] dark:hover:text-white'
              }`}
            >
              Care Plan Member
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TREATMENT_PACKAGES.map((pkg) => {
            const activePrice = pricingMode === 'plan' ? pkg.planPrice : pkg.price;
            const savings = pkg.price - pkg.planPrice;
            const isFeatured = Boolean(pkg.featured);

            return (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-2xl p-6 sm:p-7 ${
                  isFeatured
                    ? 'bg-[#0B1F3A] text-white dark:bg-[#112B4F] dark:text-[#F1F6FB] border border-[#0B1F3A] dark:border-[#3A6A9B]'
                    : 'border border-[#D5E3F0] bg-[#F4F8FC] text-[#0B1F3A] dark:border-[#1E3A5F] dark:bg-[#0D1E36] dark:text-[#F1F6FB]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={
                      isFeatured
                        ? 'font-medium text-[#8ACAF1]'
                        : 'font-medium text-[#2B7CB3] dark:text-[#68B8EA]'
                    }
                  >
                    {isFeatured ? 'Most Popular Package' : pkg.billingUnit}
                  </span>
                  {pricingMode === 'plan' && savings > 0 && (
                    <span
                      className={`tabular-nums ${
                        isFeatured ? 'text-[#CBE7FA]' : 'text-[#2B7CB3] dark:text-[#68B8EA]'
                      }`}
                    >
                      Save ${savings}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-tight">{pkg.name}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isFeatured ? 'text-[#C8DAEC]' : 'text-[#475D75] dark:text-[#9CB3CC]'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-2 border-b pb-6 border-current/15">
                  <span className="font-display text-4xl font-bold tracking-tight tabular-nums">
                    ${activePrice.toLocaleString()}
                  </span>
                  <span
                    className={`text-xs ${
                      isFeatured ? 'text-[#C8DAEC]' : 'text-[#475D75] dark:text-[#9CB3CC]'
                    }`}
                  >
                    {pkg.billingUnit}
                  </span>
                </div>

                <p
                  className={`mt-5 text-xs ${
                    isFeatured ? 'text-[#B4CBE1]' : 'text-[#475D75] dark:text-[#9CB3CC]'
                  }`}
                >
                  Ideal for: {pkg.idealFor}
                </p>

                <ul className="mt-4 flex-1 space-y-2.5 text-sm">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isFeatured ? 'text-[#68B8EA]' : 'text-[#2B7CB3] dark:text-[#68B8EA]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={isFeatured ? 'text-[#EBF3FA]' : 'text-[#1E3550] dark:text-[#DCE9F5]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.serviceId, pkg.name)}
                  className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isFeatured
                      ? 'bg-[#68B8EA] text-[#071324] hover:bg-[#8ACAF1]'
                      : 'bg-[#0B1F3A] text-white hover:bg-[#16345C] dark:bg-[#1E4F7D] dark:text-white dark:hover:bg-[#2B7CB3]'
                  }`}
                >
                  Select Package
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0B1F3A] dark:text-[#F1F6FB]">
                Itemized Fee Schedule
              </h3>
              <p className="mt-1 text-xs text-[#475D75] dark:text-[#9CB3CC]">
                Showing {pricingMode === 'plan' ? 'Harbor Care Member rates' : 'Standard self-pay fees'} · Estimated before insurance benefits.
              </p>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#2B7CB3] dark:text-[#68B8EA]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              0% interest 12-month payment plans available
            </p>
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#D5E3F0] dark:border-[#1E3A5F]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D5E3F0] bg-[#EAF3FB] text-xs font-semibold text-[#0B1F3A] dark:border-[#1E3A5F] dark:bg-[#112B4F] dark:text-[#DCE9F5]">
                  <th className="px-4 py-3.5">Code</th>
                  <th className="px-4 py-3.5">Treatment</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Typical Visit</th>
                  <th className="px-4 py-3.5 text-right">
                    {pricingMode === 'plan' ? 'Member Fee' : 'Standard Fee'}
                  </th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EFF7] bg-white dark:divide-[#1A3354] dark:bg-[#0D1E36]">
                {FEE_SCHEDULE.map((row) => {
                  const displayedFee = pricingMode === 'plan' ? row.carePlanFee : row.standardFee;
                  return (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[#F4F8FC] dark:hover:bg-[#112642]"
                    >
                      <td className="px-4 py-3.5 font-mono text-xs text-[#5B738C] tabular-nums dark:text-[#8CA6C2]">
                        {row.code}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#0B1F3A] dark:text-[#F1F6FB]">
                        {row.treatment}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#475D75] dark:text-[#9CB3CC]">
                        {row.category}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#475D75] tabular-nums dark:text-[#9CB3CC]">
                        {row.duration}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-[#0B1F3A] tabular-nums dark:text-[#F1F6FB]">
                        {displayedFee === 0 ? 'Included ($0)' : `$${displayedFee.toLocaleString()}`}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectPackage(row.serviceId, row.treatment)}
                          className="text-xs font-semibold text-[#2B7CB3] whitespace-nowrap transition-colors hover:text-[#0B1F3A] dark:text-[#68B8EA] dark:hover:text-white"
                        >
                          Book Visit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#475D75] dark:text-[#9CB3CC]">
            <span className="font-semibold text-[#0B1F3A] dark:text-[#DCE9F5]">
              Accepted PPO Networks:
            </span>
            {INSURANCE_PARTNERS.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
