import RequestPanel from '../components/RequestPanel';
import { blogPosts } from '../data/siteData';

export default function BlogPostPage({ slug }: { slug: string }) {
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-black text-white mb-5">مقاله پیدا نشد</h1>
        <a href="/blog/" className="text-teal-300 hover:underline">بازگشت به بلاگ</a>
      </section>
    );
  }

  return (
    <section className="relative pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1F2D] via-[#10283A] to-[#241936]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-sm text-white/45">
          <a href="/" className="hover:text-teal-300">خانه</a>
          <span className="mx-2">/</span>
          <a href="/blog/" className="hover:text-teal-300">بلاگ</a>
          <span className="mx-2">/</span>
          <span className="text-white/75">{post.title}</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          <article className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-8">
            <span className="inline-block bg-teal-500/10 text-teal-300 border border-teal-500/20 text-xs px-3 py-1 rounded-full mb-4">{post.category}</span>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">{post.title}</h1>
            <div className="text-sm text-white/40 mb-8">تاریخ انتشار: {post.date} · نویسنده: تیم فنی تعمیر سرا</div>
            <p className="text-lg text-white/65 leading-9 mb-8">{post.excerpt}</p>

            <div className="space-y-8">
              {post.sections.map(([title, body]) => (
                <section key={title}>
                  <h2 className="text-2xl font-black text-white mb-3">{title}</h2>
                  <p className="text-white/60 leading-9">{body}</p>
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-3xl bg-teal-500/10 border border-teal-500/25 p-6">
              <h2 className="text-xl font-black text-white mb-2">نیاز به تعمیرکار متخصص دارید؟</h2>
              <p className="text-white/55 mb-5">درخواست را ثبت کنید یا برای خرابی فوری مستقیم تماس بگیرید.</p>
              <div className="flex flex-wrap gap-3">
                <a href="/#request" className="px-5 py-3 rounded-xl bg-teal-500 text-white font-bold">ثبت درخواست</a>
                <a href="tel:+982112345678" className="px-5 py-3 rounded-xl bg-coral-500 text-white font-bold">تماس فوری</a>
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            <RequestPanel compact />
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6">
              <h2 className="text-xl font-bold text-white mb-4">مقاله‌های مرتبط</h2>
              <div className="space-y-3">
                {blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3).map((item) => (
                  <a key={item.slug} href={`/blog/${item.slug}/`} className="block text-sm text-white/60 hover:text-teal-300 leading-7">
                    {item.title}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
