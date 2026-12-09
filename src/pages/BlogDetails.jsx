import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import HeroPatternOverlay from '../components/HeroPatternOverlay';
import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import Footer from '../components/Footer';
import { SectionTag } from '../components/howItWorks/HowItWorksShared';
import { blogArticles, getBlogArticleBySlug } from '../data/blogArticles';

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const article = getBlogArticleBySlug(slug);

  // Show 3 related articles (excluding current article and duplicate featured slug)
  const relatedArticles = blogArticles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        !(
          article.slug === 'deep-clean-your-home-room-by-room' &&
          item.slug === 'deep-clean-your-home-room-by-room'
        )
    )
    .slice(0, 3);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/blog?q=${encodeURIComponent(trimmed)}` : '/blog');
  };

  const handleCopyLink = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const scrollToGuide = () => {
    const guideEl = document.getElementById('guide-content');
    if (guideEl) {
      guideEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const shareUrl =
    typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';
  const shareTitle = encodeURIComponent(article.title);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-[#036246] selection:text-white">
      <Navbar activeHref="/blog" downloadHref="#your-needs" />

      {/* ================= HERO BANNER ================= */}
      <SectionFrame>
        <section className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-8 sm:py-5 lg:px-14">
        <div
          className="relative overflow-hidden rounded-[22px] lg:rounded-[28px] px-6 sm:px-10 py-14 sm:py-16 flex flex-col items-center justify-center text-center text-white shadow-sm"
          style={{
            backgroundColor: '#045D43',
            backgroundImage: `
              radial-gradient(ellipse 56% 64% at 50% 52%, rgba(196, 214, 58, 0.44) 0%, rgba(105, 168, 56, 0.24) 42%, rgba(4, 93, 67, 0) 76%),
              linear-gradient(135deg, #034E38 0%, #05694B 52%, #024430 100%)
            `,
          }}
        >
          <HeroPatternOverlay />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 54%, rgba(255, 246, 41, 0.18) 0%, rgba(255, 246, 41, 0) 62%)',
            }}
          />

          <div className="relative z-10 w-full max-w-[820px] mx-auto flex flex-col items-center">
            <nav
              aria-label="Breadcrumb"
              className="text-[11px] sm:text-xs font-medium text-white/90 mb-3 tracking-wide flex flex-wrap items-center justify-center gap-1.5"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-[#E8D848] font-semibold">//</span>
              <Link to="/blog" className="hover:text-white transition-colors">
                Blog
              </Link>
              <span className="text-[#E8D848] font-semibold">//</span>
              <span className="text-[#F5C418] font-semibold">
                {article.breadcrumb}
              </span>
            </nav>

            <h1
              className="uppercase text-white text-[22px] sm:text-[32px] lg:text-[52px] leading-[28px] sm:leading-[40px] lg:leading-[62px]"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                letterSpacing: "0%",
                textAlign: "center",
                textTransform: "uppercase",
                textDecoration: "underline",
                textDecorationStyle: "solid",
                textDecorationOffset: "0%",
                textDecorationThickness: "0%",
                textDecorationSkipInk: "auto",
              }}
            >
              <span className="inline-block border-b-2 border-white/90 pb-2">
                {article.title}
              </span>
            </h1>

            <p className="mt-3 text-[11px] sm:text-xs text-white/85 font-normal">
              By {article.author} &bull; {article.date} &bull;{' '}
              {article.categoryLabel} &bull; {article.readTime}
            </p>

            {/* Search bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-6 flex w-full max-w-[460px] items-center rounded-full bg-white p-1.5 pl-5 shadow-md"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search Articles..."
                aria-label="Search blog articles"
                className="min-w-0 flex-1 bg-transparent text-xs text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Search articles"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F5C418] text-[#111827] transition hover:brightness-95"
              >
                <Search className="h-4 w-4 stroke-[2.2]" />
              </button>
            </form>

            {/* Topic tags */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {article.tags.map((tag, idx) => (
                <Link
                  key={tag}
                  to={`/blog?category=${encodeURIComponent(
                    tag === 'Deep Cleaning' ? 'Cleaning' : tag
                  )}`}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
                    idx === 0
                      ? 'bg-[#F5C418] text-[#111827] shadow-xs'
                      : 'bg-white/12 text-white border border-white/25 hover:bg-white/20'
                  }`}
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
        </section>
      </SectionFrame>

      {/* ================= LEAD ARTICLE CARD ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-6">
        <article className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-6 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 overflow-hidden rounded-xl bg-[#F3F4F6]">
            <img
              src={article.img}
              alt={article.imgAlt}
              className="w-full h-56 sm:h-72 object-cover"
            />
          </div>

          <div className="md:col-span-6 flex flex-col items-start">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#036246]">
              {article.badge || article.category}
            </span>
            <h2 className="mt-1 text-xl sm:text-[26px] font-bold tracking-tight text-[#111827] leading-snug">
              {article.title}
            </h2>
            <p className="mt-2.5 text-xs sm:text-[13px] text-[#6B7280] leading-relaxed">
              {article.excerpt}
            </p>
            <p className="mt-4 text-[11px] font-medium text-[#9CA3AF]">
              {article.date} &bull; {article.category} &bull; {article.readTime}
            </p>

            <button
              type="button"
              onClick={scrollToGuide}
              className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#F5C418] hover:brightness-95 px-4 py-2 text-xs font-semibold text-[#111827] shadow-2xs transition cursor-pointer"
            >
              <span>Read More</span>
              <span className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center">
                <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </div>
        </article>
        </section>
      </SectionFrame>

      {/* ================= ARTICLE BODY & CHECKLIST ================= */}
      <SectionFrame>
        <article
          id="guide-content"
          className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-8"
        >
        <div className="max-w-[920px] mx-auto">
          <h2 className="text-xl sm:text-[24px] font-bold tracking-tight text-[#111827]">
            {article.guideTitle}
          </h2>
          <p className="mt-3 text-xs sm:text-[13.5px] text-[#4B5563] leading-relaxed">
            {article.guideIntro}
          </p>

          {article.sectionsBeforeImages.map((section) => (
            <section key={section.heading} className="mt-7">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                {section.heading}
              </h3>
              <div className="mt-2.5 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-xs sm:text-[13.5px] text-[#4B5563] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {/* Inline 2-Photo Row */}
          {article.inlineImages?.length > 0 && (
            <div className="my-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {article.inlineImages.map((image) => (
                <div
                  key={image.alt}
                  className="overflow-hidden rounded-xl bg-[#F3F4F6] border border-[#E5E7EB]"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-48 sm:h-56 object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {article.sectionsAfterImages.map((section) => (
            <section key={section.heading} className="mt-7">
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                {section.heading}
              </h3>
              <div className="mt-2.5 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-xs sm:text-[13.5px] text-[#4B5563] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {/* Dark Green Checklist Card */}
          <div className="relative overflow-hidden my-8 rounded-[20px] bg-gradient-to-br from-[#046B4C] via-[#036246] to-[#024A34] p-6 sm:p-8 text-white shadow-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -bottom-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
            />
            <h3 className="relative z-10 text-lg sm:text-[22px] font-bold tracking-tight">
              {article.checklistTitle}
            </h3>

            <ul className="relative z-10 mt-4 space-y-2.5">
              {article.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/95 leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 w-4 h-4 rounded-full bg-white text-[#036246] flex items-center justify-center shrink-0"
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Closing note */}
          <p className="text-xs sm:text-[13.5px] text-[#4B5563] leading-relaxed">
            {article.closingNote}
          </p>

          {/* Share bar + Bottom tags */}
          <div className="mt-6 border-t border-gray-100 pt-5">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
              <span className="font-medium">Share this guide:</span>
              <a
                href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#111827] hover:text-[#036246]"
              >
                WhatsApp
              </a>
              <span aria-hidden="true">&bull;</span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#111827] hover:text-[#036246]"
              >
                Facebook
              </a>
              <span aria-hidden="true">&bull;</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#111827] hover:text-[#036246]"
              >
                X
              </a>
              <span aria-hidden="true">&bull;</span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="cursor-pointer font-semibold text-[#036246] hover:underline"
              >
                {copied ? 'Copied!' : 'Copy link'}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {article.bottomTags.map((tag) => (
                <Link
                  key={tag}
                  to={`/blog?category=${encodeURIComponent(
                    tag === 'Deep Cleaning' ? 'Cleaning' : tag
                  )}`}
                  className="rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 text-[11px] font-medium text-[#4B5563] transition hover:border-[#036246]/35 hover:text-[#036246]"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
        </article>
      </SectionFrame>

      {/* ================= RELATED ARTICLES ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <div className="mb-6">
          <SectionTag label="Articles" />
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
            Latest Articles &amp; Home Care Guides
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {relatedArticles.map((item) => (
            <article
              key={item.slug}
              className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col transition-colors hover:border-[#036246]/35"
            >
              <div className="h-40 overflow-hidden bg-[#F3F4F6]">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14px] font-bold text-[#111827] leading-snug">
                      {item.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[#03624614] px-2 py-0.5 text-[10px] font-semibold text-[#036246]">
                      {item.shortReadTime}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#6B7280] mt-1.5 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                <Link
                  to={`/blog/${item.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#036246] hover:underline w-fit"
                >
                  Read More <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        </section>
      </SectionFrame>

      <SectionFrame>
        <YourNeedsYourChoiceBanner />
      </SectionFrame>
      <SectionFrame
        className="border-b-0"
        innerClassName="bg-[#036246]"
        showInnerBorder={false}
      >
        <Footer showTopBadge={false} />
      </SectionFrame>
    </div>
  );
}
