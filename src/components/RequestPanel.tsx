import { useState } from 'react';

type RequestStatus = 'idle' | 'submitting' | 'success' | 'offline' | 'error';

export default function RequestPanel({ compact = false }: { compact?: boolean }) {
  const [phone, setPhone] = useState('');
  const [device, setDevice] = useState('یخچال و فریزر');
  const [brand, setBrand] = useState('مجیک');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!phone.trim()) {
      setStatus('error');
      setError('لطفا شماره تماس را وارد کنید.');
      return;
    }

    setStatus('submitting');

    const payload = {
      phone,
      device,
      brand,
      message,
      source: 'website-request-form',
    };

    try {
      const API_BASE = '/api/contact/';
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('در ارسال درخواست مشکلی پیش آمد.');
      }

      setStatus('success');
      setError('');
      setPhone('');
      setMessage('');
      setDevice('یخچال و فریزر');
      setBrand('مجیک');
    } catch (err) {
      console.error(err);

      try {
        const stored = JSON.parse(localStorage.getItem('repair_requests') || '[]');
        stored.push({ ...payload, createdAt: new Date().toISOString() });
        localStorage.setItem('repair_requests', JSON.stringify(stored));
        setStatus('offline');
        setError('درخواست شما ذخیره شد و هنگام اتصال مجدد ارسال خواهد شد.');
      } catch (storageError) {
        console.error(storageError);
        setStatus('error');
        setError('در ارسال درخواست مشکلی رخ داد. لطفاً دوباره تلاش کنید.');
      }
    }
  };

  return (
    <form
      id="request"
      onSubmit={handleSubmit}
      className={`relative glass-card rounded-3xl border border-teal-500/20 ${compact ? 'p-5' : 'p-6 sm:p-8'}`}
    >
      <div className="absolute -inset-3 bg-gradient-to-r from-teal-500/15 via-coral-500/15 to-yellow-500/15 rounded-3xl blur-2xl -z-10" />
      <div className="text-center mb-5">
        <h2 className="text-xl font-bold text-white mb-2">ثبت درخواست تعمیر</h2>
        <p className="text-sm text-white/50">
          فقط شماره، نوع دستگاه و برند کافی است. توضیح مشکل اختیاری است.
        </p>
      </div>

      <div className="grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <select
            value={device}
            onChange={(event) => setDevice(event.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-teal-500"
          >
            <option value="یخچال و فریزر">یخچال و فریزر</option>
            <option value="ماشین لباسشویی">ماشین لباسشویی</option>
            <option value="ماشین ظرفشویی">ماشین ظرفشویی</option>
            <option value="کولر گازی">کولر گازی</option>
            <option value="مایکروفر">مایکروفر</option>
            <option value="جاروبرقی">جاروبرقی</option>
          </select>
          <select
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-teal-500"
          >
            <option value="مجیک">مجیک</option>
            <option value="سامسونگ">سامسونگ</option>
            <option value="ال‌جی">ال‌جی</option>
            <option value="پارس‌خزر">پارس‌خزر</option>
            <option value="بوش">بوش</option>
            <option value="اسنوا">اسنوا</option>
          </select>
        </div>

        <input
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          type="tel"
          placeholder="۰۹۱۲-۳۴۵-۶۷۸۹"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 outline-none focus:border-teal-500 direction-ltr text-left"
        />

        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={4}
          placeholder="توضیحات مشکل دستگاه (اختیاری)"
          className="w-full px-4 py-3 rounded-3xl bg-white/5 border border-white/10 text-white placeholder-white/40 outline-none focus:border-teal-500 resize-none"
        />

        {error ? (
          <div
            className={`rounded-3xl px-4 py-3 text-sm ${
              status === 'offline'
                ? 'border border-amber-500/20 bg-amber-500/10 text-amber-100'
                : 'border border-red-500/20 bg-red-500/10 text-red-100'
            }`}
          >
            {error}
          </div>
        ) : null}

        {status === 'success' ? (
          <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
            درخواست شما با موفقیت ثبت شد. خیلی زود با شما تماس می‌گیریم.
          </div>
        ) : null}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-coral-500 to-orange-500 text-white font-bold shadow-lg shadow-coral-500/30 hover:scale-[1.01] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? 'در حال ارسال...' : 'ثبت درخواست رایگان'}
        </button>

        <a
          href="tel:09128755173"
          className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/8 border border-white/10 text-white/80 hover:text-white hover:border-teal-400/40 transition-colors"
        >
          تماس فوری: ۰۹۱۲-۸۷۵۵-۱۷۳
        </a>
      </div>
    </form>
  );
}
