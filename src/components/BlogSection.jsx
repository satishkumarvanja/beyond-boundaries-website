import React from 'react';
import { articlesData } from '../data/articles';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';

export default function BlogSection() {
  const featuredArticle = articlesData[0];
  const sideArticles = articlesData.slice(1);

  return (
    <section id="blog" className="py-24 bg-white border-b border-navy/10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-navy/10 pb-10">
          <div className="max-w-2xl space-y-3">
            <span className="editorial-section-tag">Insights & Analysis</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy leading-editorial-tight">
              International Admissions Journal
            </h2>
            <p className="text-charcoal-muted text-base leading-relaxed">
              In-depth essays, scholarship breakdowns, visa regulatory briefings, and practical guides written by experienced international education advisors.
            </p>
          </div>

          <a
            href="#blog"
            className="text-xs font-semibold uppercase tracking-widest-editorial text-navy hover:text-gold-dark transition-colors inline-flex items-center gap-2 border-b border-navy pb-1"
          >
            <span>View All Insights</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Magazine-Style Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Featured Article (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-offwhite border border-navy/15 flex flex-col justify-between group hover:border-gold/50 transition-all duration-300 shadow-editorial">
            <div>
              <div className="relative h-80 overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-navy text-gold px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  Featured Longform
                </div>
              </div>

              <div className="p-8 lg:p-10 space-y-4">
                <div className="flex items-center gap-4 text-xs text-charcoal-muted">
                  <span className="font-semibold text-gold-dark uppercase tracking-wider">
                    {featuredArticle.category}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {featuredArticle.readTime}
                  </span>
                  <span>·</span>
                  <span>{featuredArticle.date}</span>
                </div>

                <h3 className="font-serif text-2xl lg:text-3xl text-navy group-hover:text-gold-dark transition-colors leading-snug">
                  {featuredArticle.title}
                </h3>

                <p className="text-sm text-charcoal leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>
            </div>

            <div className="p-8 lg:p-10 pt-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-navy group-hover:text-gold-dark inline-flex items-center gap-2">
                <span>Read Full Analysis</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>

          {/* Side Editorial Articles (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {sideArticles.map((article) => (
              <div
                key={article.id}
                className="p-6 bg-offwhite/50 border border-navy/10 hover:border-gold/40 hover:bg-white transition-all duration-300 flex flex-col justify-between group shadow-editorial"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs text-charcoal-muted">
                    <span className="font-semibold text-gold-dark uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h4 className="font-serif text-lg text-navy group-hover:text-gold-dark transition-colors leading-snug">
                    {article.title}
                  </h4>

                  <p className="text-xs text-charcoal-muted line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-navy/10">
                  <span className="text-xs font-semibold text-navy group-hover:text-gold-dark inline-flex items-center gap-1.5">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
