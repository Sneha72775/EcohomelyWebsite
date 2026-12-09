import { useState } from "react";
import { Pause, Play, Star } from "lucide-react";
import ecohomelyIcon from "../assets/Eco.png";
import reviewsCover from "../assets/customrsays.png";

const testimonials = [
  {
    category: "Plumbing",
    quote:
      "“The plumber I hired was punctual, professional and solved my bathroom leakage problem in no time. Will definitely use Ecohomely again for all home services. Great platform!”",
    initials: "KN",
    name: "Karthik Naidu",
    location: "Gajuwaka, Vizag",
  },
  {
    category: "Tutoring",
    quote:
      "“The tutor we found for our daughter has been amazing. She's improved so much in math in just a few weeks! The platform makes it easy to find qualified professionals.”",
    initials: "LD",
    name: "Lakshmi Devi",
    location: "Madhurawada, Vizag",
  },
  {
    category: "Plumbing",
    quote:
      "“The plumber I hired was punctual, professional and solved my bathroom leakage problem in no time. Will definitely use Ecohomely again for all home services. Great platform!”",
    initials: "GB",
    name: "Ghosh Babu",
    location: "Gajuwaka, Vizag",
  },
];

function StarRow({ className = "", starClassName = "h-3.5 w-3.5" }) {
  return (
    <span className={`flex items-center text-[#F97316] ${className}`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`${starClassName} fill-current`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function VideoCover({ src }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1F2937] to-[#006B4B] px-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-2xl font-black text-white">
          e
        </span>
        <p className="text-sm font-semibold text-white">
          Ecohomely video review
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt="An Ecohomely electrician working on a wall electrical panel"
      loading="lazy"
      onError={() => setImageFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function WhatOurCustomersSay({
  coverSrc = reviewsCover,
  iconSrc = ecohomelyIcon,
}) {
  const [iconFailed, setIconFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="reviews" className="w-full bg-white pb-6 pt-6 lg:pb-8 lg:pt-12">
      <div className="mx-auto flex min-h-[865px] w-full max-w-[1440px] items-center px-6 sm:px-12 lg:min-h-0 lg:px-24">
        <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: header, rating summary, and video review */}
          <div className="flex flex-col lg:col-span-5">
            <div className="mb-2.5 flex items-center gap-2">
              {!iconFailed && iconSrc ? (
                <img
                  src={iconSrc}
                  alt=""
                  aria-hidden="true"
                  onError={() => setIconFailed(true)}
                  className="site-logo object-contain"
                />
              ) : (
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#006B4B] text-[10px] font-black text-white">
                  e
                </span>
              )}
              <p className="text-[13px] font-semibold text-[#111827]">
                Reviews
              </p>
            </div>

            <h2 className="mb-2.5 text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#111827] sm:text-[42px] lg:text-[44px]">
              <span className="block">What Our</span>
              <span className="block">Customers Say</span>
            </h2>

            <p className="mb-2.5 text-[14px] text-[#4B5563]">
              Trusted by thousands of Vizag residents.
            </p>

            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="text-[15px] font-bold text-[#111827]">4.9</span>
              <StarRow className="gap-0.5" />
              <span className="text-[12px] text-[#6B7280]">
                - 2K+ happy customers in Visakhapatnam
              </span>
            </div>

            <div className="group relative aspect-[4/4.35] w-full overflow-hidden rounded-[16px] bg-[#1F2937] text-left shadow-[0_14px_32px_rgba(17,24,39,0.12)]">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={
                  isPlaying
                    ? "Pause Priya Reddy's video review"
                    : "Play Priya Reddy's video review"
                }
                className="relative block h-full w-full cursor-pointer text-left"
              >
                <VideoCover src={coverSrc} />
                <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/15" />

                <span className="absolute left-3.5 top-3.5 z-10 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111827] shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                  {isPlaying ? "Playing" : "Video Review"}
                </span>

                <span className="absolute inset-0 z-10 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#111827] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-[#111827]" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-[#111827]" />
                    )}
                  </span>
                </span>
              </button>

              <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                {/* 5-star row above the review description */}
                <StarRow className="mb-2 gap-1" starClassName="h-3.5 w-3.5" />

                <p className="mb-3.5 text-[12.5px] leading-[1.48] text-white sm:text-[13px]">
                  “Found an excellent electrician through Ecohomely who fixed my
                  wiring issues quickly and professionally. Highly recommend!”
                </p>

                {/* Reviewer name & category row */}
                <div className="flex items-center justify-between gap-2 border-t border-white/25 pt-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-jakarta flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/20 text-[18px] font-semibold leading-[1.3] tracking-[0] text-white backdrop-blur-sm">
                      PR
                    </span>
                    <div className="flex flex-col text-left">
                      <span className="text-[13px] font-semibold leading-tight text-white">
                        Priya Reddy
                      </span>
                      <span className="text-[11px] text-white">
                        MVP Colony, Vizag
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    Electrical
                  </span>
                </div>

                {/* White video progress line below name */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/35">
                    <div
                      className={`h-full rounded-full bg-white transition-all duration-500 ${
                        isPlaying ? "w-2/3" : "w-1/3"
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-white">
                    {isPlaying ? "0:28 / 0:45" : "0:45"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: stacked testimonial cards */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {testimonials.map((testimonial) => (
              <article
                key={`${testimonial.initials}-${testimonial.name}`}
                className="rounded-[18px] border border-[#E5E7EB] bg-white p-6 shadow-[0_6px_24px_rgba(17,24,39,0.04)] transition hover:border-[#D1D5DB]"
              >
                <div className="mb-3.5 flex items-center justify-between">
                  <StarRow className="gap-1" starClassName="h-4 w-4" />
                  <span className="rounded-full bg-[#E6F4EF] px-3 py-1 text-[11px] font-semibold text-[#006B4B]">
                    {testimonial.category}
                  </span>
                </div>

                <p className="mb-5 text-[13.5px] leading-[1.6] text-[#374151] sm:text-[14px]">
                  {testimonial.quote}
                </p>

                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E6F4EF] text-[12px] font-bold text-[#006B4B]">
                    {testimonial.initials}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[13px] font-bold leading-tight text-[#111827]">
                      {testimonial.name}
                    </span>
                    <span className="mt-0.5 text-[11.5px] text-[#6B7280]">
                      {testimonial.location}
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}