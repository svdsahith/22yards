import { ArrowUpRight, BookOpen } from 'lucide-react';
import { blogs } from '@/data/content';
import Newsletter from '@/components/Newsletter';

export default function Blogs() {
  return (
    <div>
    <section id="blogs" className="bg-sand-100 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="reveal-fade">
              <h2 className="flex items-center gap-2 text-3xl font-medium tracking-wide-ish uppercase text-forest-700">
                <BookOpen className="h-4 w-4" />
                22Yards Perspective
              </h2>
            </div>
            <div className="mt-4 overflow-hidden">
              <h3 className="reveal-text font-display text-xl font-medium leading-tight text-ink-900 sm:text-xl text-balance">
                Thoughts on destinations, hospitality, and long-term asset creation.
              </h3>
            </div>
            <p className="reveal-blur mt-3 text-base text-ink-600" style={{ transitionDelay: '0.15s' }}>
              Our perspective on emerging destinations, hospitality development,
            and what it takes to build assets that endure.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, i) => (
            <article
              key={blog.title}
              data-stagger={(i * 90).toString()}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:shadow-xl"
            >
              <div className="hover-zoom-image relative aspect-[16/10] overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="blog-img h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-forest-800 backdrop-blur-sm">
                  {blog.category}
                </span>
              </div>
              <div className="p-6">
                <span className="text-xs text-ink-400">{blog.date}</span>
                <h3 className="mt-2 font-display text-xl font-medium leading-snug text-ink-900 group-hover:text-forest-700">
                  {blog.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{blog.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest-700">
                  Read More
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <Newsletter />
    </div>
  );
}
