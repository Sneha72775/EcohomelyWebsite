import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import HeroPatternOverlay from '../components/HeroPatternOverlay';
import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import Footer from '../components/Footer';
import { SectionTag } from '../components/howItWorks/HowItWorksShared';
import {
  blogArticles,
  blogCategories,
  featuredBlogSlug,
} from '../data/blogArticles';

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(
    () => searchParams.get('q') || ''
  );
  const initialCategory = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState(
    blogCategories.includes(initialCategory) ? initialCategory : 'All Articles'
  );

  const featuredArticle =
    blogArticles.find((article) => article.slug === featuredBlogSlug) ??
    blogArticles[0];

  const gridArticles = useMemo(
    () => blogArticles.filter((article) => article.slug !== featuredBlogSlug),
    []
  );

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return gridArticles.filter((article) => {
      const matchesCategory =
        activeCategory === 'All Articles' ||
        article.category === activeCategory ||
        article.filterTags.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.filterTags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, gridArticles, searchQuery]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextParams = new URLSearchParams(searchParams);
    if (category === 'All Articles') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', category);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const listEl = document.getElementById('blog-articles');
    if (listEl) {
      listEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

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

          <div className="relative z-10 w-full max-w-[760px] mx-auto flex flex-col items-center">
            <p className="text-[11px] sm:text-xs font-medium text-white/90 mb-3 tracking-wide">
              Home <span className="mx-1.5 text-[#E8D848] font-semibold">//</span>{' '}
              Blog
            </p>

            <h1
              className="uppercase text-white text-[28px] sm:text-[36px] lg:text-[52px] leading-[34px] sm:leading-[44px] lg:leading-[62px]"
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
                BLOG &amp; INSIGHTS, ONE APP
              </span>
            </h1>

            <p className="mt-3 text-xs sm:text-[13px] text-white/90 max-w-lg mx-auto leading-relaxed font-normal">
              Practical guides from Visakhapatnam — cleaning, electrical,
              plumbing and home care, written for real homes.
            </p>

            {/* Search bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-6 flex w-full max-w-[500px] items-center rounded-full bg-white p-1.5 pl-5 shadow-md"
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

            {/* Category filter pills */}
            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="mt-5 flex flex-wrap items-center justify-center gap-2"
            >
              {blogCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#F5C418] text-[#111827] shadow-xs'
                        : 'bg-white/12 text-white border border-white/25 hover:bg-white/20'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        </section>
      </SectionFrame>

      {/* ================= FEATURED ARTICLE ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-6">
        <article className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-6 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 overflow-hidden rounded-xl bg-[#F3F4F6]">
            <img
              src={featuredArticle.img}
              alt={featuredArticle.imgAlt}
              className="w-full h-56 sm:h-64 object-cover"
            />
          </div>

          <div className="md:col-span-6 flex flex-col items-start">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#036246]">
              {featuredArticle.badge}
            </span>
            <h2 className="mt-1 text-xl sm:text-[26px] font-bold tracking-tight text-[#111827] leading-snug">
              {featuredArticle.title}
            </h2>
            <p className="mt-2.5 text-xs sm:text-[13px] text-[#6B7280] leading-relaxed">
              {featuredArticle.excerpt}
            </p>
            <p className="mt-4 text-[11px] font-medium text-[#9CA3AF]">
              {featuredArticle.date} &bull; {featuredArticle.category} &bull;{' '}
              {featuredArticle.readTime}
            </p>

            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#F5C418] hover:brightness-95 px-4 py-2 text-xs font-semibold text-[#111827] shadow-2xs transition"
            >
              <span>Read More</span>
              <span className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </article>
        </section>
      </SectionFrame>

      {/* ================= LATEST ARTICLES GRID ================= */}
      <SectionFrame>
        <section
          id="blog-articles"
          className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-10"
        >
        <div className="mb-6">
          <SectionTag label="Articles" />
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
            Latest Articles &amp; Home Care Guides
          </h2>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-6 py-12 text-center">
            <p className="text-base font-bold text-[#111827]">
              No matching articles found
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              Try another keyword or reset the topic filter to view all guides.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All Articles');
              }}
              className="mt-4 cursor-pointer rounded-full bg-[#036246] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#024e38]"
            >
              Show all articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col transition-colors hover:border-[#036246]/35"
              >
                <div className="h-40 overflow-hidden bg-[#F3F4F6]">
                  <img
                    src={article.img}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[14px] font-bold text-[#111827] leading-snug">
                        {article.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[#03624614] px-2 py-0.5 text-[10px] font-semibold text-[#036246]">
                        {article.shortReadTime}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#6B7280] mt-1.5 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${article.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#036246] hover:underline w-fit"
                  >
                    Read More <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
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
