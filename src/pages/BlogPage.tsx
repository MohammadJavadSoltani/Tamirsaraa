import { useMemo, useState } from 'react';
import { blogPosts } from '../data/siteData';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredPosts = useMemo(
    () => blogPosts.filter((post) => `${post.title} ${post.excerpt} ${post.category}`.includes(searchTerm)),
    [searchTerm]
  );

  return (
    <section className="relative pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] to-[#10283A]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-sm mb-5">بلاگ</div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">بلاگ و راهنمای تعمیرات</h1>
          <p className="text-white/55 max-w-2xl mx-auto leading-8 mb-6">مقاله‌های کوتاه و کاربردی برای شناخت بهتر خرابی قبل از تماس.</p>
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="جستجو در مقالات..."
            className="w-full max-w-md px-4 py-3 rounded-xl bg-white/8 border border-white/10 text-white placeholder-white/35 outline-none focus:border-teal-400"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => (
            <a key={post.slug} href={`/blog/${post.slug}/`} className="group rounded-3xl bg-white/[0.04] border border-white/10 overflow-hidden hover:border-teal-400/40 transition-all">
              <div className="h-40 bg-gradient-to-br from-teal-500/25 via-coral-500/20 to-yellow-500/20 flex items-center justify-center">
                <span className="text-5xl">📝</span>
              </div>
              <div className="p-5">
                <span className="inline-block bg-teal-500/10 text-teal-300 border border-teal-500/20 text-xs px-3 py-1 rounded-full mb-3">{post.category}</span>
                <h2 className="font-bold text-white mb-2 group-hover:text-teal-300 transition leading-7">{post.title}</h2>
                <p className="text-sm text-white/50 leading-7 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-white/35">
                  <span>{post.date}</span>
                  <span className="text-teal-300">ادامه مطلب ←</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12 text-white/45">مقاله‌ای پیدا نشد.</div>
        )}
      </div>
    </section>
  );
}
