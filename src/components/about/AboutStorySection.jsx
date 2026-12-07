import appHomePhone from "../../assets/iPhone 14 Pro2.png";

const storyCards = [
  {
    eyebrow: "The Problem",
    title: "Help at home should not be guesswork",
    body: "Finding a trusted local professional still takes luck, word of mouth and guesswork. You rarely know who is coming, what they charge, or whether they will do the job well.",
  },
  {
    eyebrow: "Our Solution",
    title: "One app, verified people, your choice",
    body: "Ecohomely brings verified local professionals into one app — with profiles, reviews and direct in-app contact — so you choose with confidence every time.",
  },
  {
    eyebrow: "Mission",
    title: "Make finding and connecting easy, for everyone",
    body: "Our mission is to make finding and connecting with local service professionals easy for everyone — families and professionals alike.",
  },
  {
    eyebrow: "Vision",
    title: "A trusted digital place for all home services",
    body: "Our vision is to build a trusted digital place for all home services and home solutions, starting with Visakhapatnam.",
  },
];

export default function AboutStorySection() {
  return (
    <section className="w-full bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Ecohomely Customer App iPhone mockup */}
          <div className="flex justify-center lg:col-span-5">
            <img
              src={appHomePhone}
              alt="Ecohomely customer app showing home services, AI assistant, and exclusive offers"
              loading="lazy"
              className="h-auto w-full max-w-[260px] drop-shadow-[0_22px_40px_rgba(17,24,39,0.14)] sm:max-w-[295px]"
            />
          </div>

          {/* Right: 2x2 Problem / Solution / Mission / Vision cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
            {storyCards.map((card) => (
              <article
                key={card.eyebrow}
                className="flex min-h-[215px] flex-col justify-between rounded-[14px] border border-[#E2ECE7] bg-[#EFF5F2] p-6 transition-shadow hover:shadow-sm sm:p-7"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-[#036246]">
                    {card.eyebrow}
                  </p>
                  <h2 className="font-jakarta mt-1.5 text-[18px] font-bold leading-snug text-[#111827] sm:text-[20px]">
                    {card.title}
                  </h2>
                </div>

                <p className="mt-6 text-[12.5px] leading-[1.6] text-[#4B5563] sm:text-[13px]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
