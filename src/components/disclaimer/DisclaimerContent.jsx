import React from "react";
import SectionFrame from "../SectionFrame";

const bulletPoints = [
  "Do not guarantee service quality, safety, or punctuality.",
  "Are not responsible for accidents, damages, or delays.",
  "Are not liable for customer behavior, health issues, or misbehavior by workers.",
];

export default function DisclaimerContent() {
  return (
    <SectionFrame
      className="border-b border-slate-200"
      innerClassName="bg-white"
      showInnerBorder={false}
    >
      <div className="mx-auto max-w-4xl px-6 py-14 sm:px-10 sm:py-16 md:px-14">
        {/* Bold Lead Statement */}
        <h2 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl md:text-[22px]">
          Ecohomely is a neutral platform that only connects customers and
          workers. We:
        </h2>

        {/* Bulleted Disclaimer Points */}
        <ul className="mt-5 space-y-2.5 pl-5 text-sm leading-relaxed text-slate-600 list-disc marker:text-slate-400 sm:text-[15px]">
          {bulletPoints.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>

        {/* Closing Two-Line Note */}
        <div className="mt-6 space-y-1.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          <p>
            We strongly advise both users and workers to exercise caution,
            review profiles, and ensure safe practices.
          </p>
          <p>Use of the platform is at your own discretion and risk.</p>
        </div>
      </div>
    </SectionFrame>
  );
}