import { useState } from 'react';
import { Star } from 'lucide-react';
import {
  PATIENT_REVIEWS,
  RATING_BREAKDOWN,
  type ServiceCategory,
} from '../data/clinicData';

const REVIEW_FILTERS: Array<'All' | ServiceCategory> = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

export function ReviewsSection() {
  const [filter, setFilter] = useState<'All' | ServiceCategory>('All');

  const filteredReviews =
    filter === 'All'
      ? PATIENT_REVIEWS
      : PATIENT_REVIEWS.filter((review) => review.category === filter);

  return (
    <section
      id="reviews"
      className="border-b border-[#D5E3F0] bg-[#F4F8FC] py-16 lg:py-24 dark:border-[#1E3A5F] dark:bg-[#071324]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#2B7CB3] dark:text-[#68B8EA]">
              Patient Testimonials & Reviews
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-[#F1F6FB]">
              Trusted by over 4,800 Seattle patients.
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
              Every review is collected after verified completed visits covering preventive exams,
              cosmetic upgrades, orthodontic alignment, and restorative surgery.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D5E3F0] bg-white p-5 lg:col-span-6 dark:border-[#1E3A5F] dark:bg-[#0D1E36]">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="sm:border-r sm:border-[#E6EFF7] sm:pr-6 dark:sm:border-[#1E3A5F]">
                <p className="font-display text-4xl font-bold tracking-tight text-[#0B1F3A] tabular-nums dark:text-[#F1F6FB]">
                  4.9
                </p>
                <div className="mt-1 flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="h-4 w-4 fill-[#2B7CB3] text-[#2B7CB3] dark:fill-[#68B8EA] dark:text-[#68B8EA]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-[#475D75] tabular-nums dark:text-[#9CB3CC]">
                  642 verified reviews
                </p>
              </div>

              <div className="flex-1 space-y-1.5">
                {RATING_BREAKDOWN.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2.5 text-xs">
                    <span className="w-8 shrink-0 text-[#475D75] tabular-nums dark:text-[#9CB3CC]">
                      {row.stars} star
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EAF3FB] dark:bg-[#132946]">
                      <div
                        className="h-full rounded-full bg-[#2B7CB3] dark:bg-[#68B8EA]"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-8 shrink-0 text-right font-medium text-[#0B1F3A] tabular-nums dark:text-[#DCE9F5]">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-1 rounded-lg bg-[#EAF3FB] p-1 w-fit dark:bg-[#112B4F]">
          {REVIEW_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-white text-[#0B1F3A] shadow-sm dark:bg-[#68B8EA] dark:text-[#071324]'
                    : 'text-[#475D75] hover:text-[#0B1F3A] dark:text-[#B0C6DE] dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Reviews' : cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl border border-[#D5E3F0] bg-white p-6 dark:border-[#1E3A5F] dark:bg-[#0D1E36]"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[#475D75] dark:text-[#9CB3CC]">
                <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[#2B7CB3] text-[#2B7CB3] dark:fill-[#68B8EA] dark:text-[#68B8EA]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="tabular-nums">{review.date}</span>
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#1E3550] dark:text-[#DCE9F5]">
                “{review.quote}”
              </blockquote>

              <p className="mt-4 border-t border-[#E6EFF7] pt-3 text-xs text-[#2B7CB3] dark:border-[#1A3354] dark:text-[#68B8EA]">
                Outcome: {review.outcome}
              </p>

              <div className="mt-3 text-xs">
                <p className="font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                  {review.patientName}
                </p>
                <p className="mt-0.5 text-[#475D75] dark:text-[#9CB3CC]">
                  {review.roleContext}
                  <span className="mx-1.5 text-[#9BB7D0] dark:text-[#355A82]" aria-hidden="true">
                    ·
                  </span>
                  {review.doctorName}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
