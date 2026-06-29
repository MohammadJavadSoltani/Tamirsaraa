import RequestPanel from '../components/RequestPanel';

export default function ContactPage() {
  return (
    <section className="relative pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1F2D] via-[#10283A] to-[#241936]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          <div>
            <div className="inline-flex px-4 py-2 rounded-full bg-coral-500/10 border border-coral-500/30 text-coral-300 text-sm mb-5">تماس با ما</div>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-5">پشتیبانی تعمیر سرا</h1>
            <p className="text-white/60 leading-8 mb-8">برای خرابی فوری تماس بگیرید. برای موارد عادی، فرم درخواست را پر کنید تا اپراتور با شما تماس بگیرد.</p>

            <div className="grid lg:grid-cols-3 gap-5">
              <a href="tel:09128755173" className="rounded-3xl bg-coral-500/10 border border-coral-500/30 p-6 hover:bg-coral-500/15 transition-colors">
                <div className="text-4xl mb-4">☎️</div>
                <h2 className="text-xl font-bold text-white mb-2">تماس فوری</h2>
                <div className="text-coral-300 font-black direction-ltr text-left">0912-8755-173</div>
              </a>
              <a href="https://wa.me/989128755173" className="rounded-3xl bg-green-500/10 border border-green-500/30 p-6 hover:bg-green-500/15 transition-colors">
                <div className="text-4xl mb-4">💬</div>
                <h2 className="text-xl font-bold text-white mb-2">واتساپ</h2>
                <div className="text-green-300 font-black direction-ltr text-left">0912-8755-173</div>
              </a>
              <a href="https://ble.ir/taamirsaraa" className="rounded-3xl bg-blue-500/10 border border-blue-500/30 p-6 hover:bg-blue-500/15 transition-colors">
                <div className="text-4xl mb-4">💬</div>
                <h2 className="text-xl font-bold text-white mb-2">بله</h2>
                <div className="text-blue-300 font-black direction-ltr text-left">@taamirsaraa</div>
              </a>
              <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6">
                <div className="text-4xl mb-4">⏱️</div>
                <h2 className="text-xl font-bold text-white mb-2">ساعات پاسخگویی</h2>
                <p className="text-white/55">ثبت درخواست و تماس اضطراری: ۲۴ ساعته</p>
              </div>
              <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6">
                <div className="text-4xl mb-4">📍</div>
                <h2 className="text-xl font-bold text-white mb-2">محدوده پوشش</h2>
                <p className="text-white/55">تهران، کرج و حومه</p>
              </div>
            </div>
          </div>
          <RequestPanel compact />
        </div>
      </div>
    </section>
  );
}
