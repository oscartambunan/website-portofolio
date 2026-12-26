'use client';

import { useState } from 'react';
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactSection() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Gagal mengirim pesan.');
      }

      setSubmitStatus({
        type: 'success',
        message: t(
          'Pesan Anda berhasil dikirim langsung ke email Oscar Tambunan! Terima kasih telah menghubungi.',
          'Your message has been sent directly to Oscar Tambunan! Thank you for reaching out.'
        ),
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : t(
              'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.',
              'An error occurred while sending the message. Please try again.'
            );
      setSubmitStatus({
        type: 'error',
        message: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0a0a0a] text-white py-10 sm:py-12 lg:pt-4 lg:pb-8"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {/* Top Row: Giant Editorial Heading + Direct Email & Location */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-6 sm:pb-8 lg:pb-6">
          <div className="lg:col-span-7">
            <h2 className="font-luxury text-4xl sm:text-6xl lg:text-[62px] font-normal leading-[0.95] tracking-tight text-white">
              {t('Hubungi', 'Get In')}
              <br />
              {t('Saya', 'Touch')}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 space-y-2.5 text-sm">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1">
                {t('Email Langsung', 'Direct Email')}
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="text-base sm:text-lg font-medium text-white hover:text-[#d8b774] transition-colors break-all"
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">
                {t('Lokasi', 'Location')}
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                {t('Depok, Jawa Barat, Indonesia', 'Depok, West Java, Indonesia')}
              </p>
            </div>
          </div>
        </div>

        {/* Always-Visible Clean Direct Message Form */}
        <div className="border-t border-white/[0.12] pt-6 sm:pt-7 lg:pt-5 pb-6 sm:pb-8 lg:pb-5">
          <h3 className="text-sm sm:text-base font-bold text-white tracking-tight mb-4">
            {t('Kirim Pesan Langsung', 'Send a Direct Message')}
          </h3>

          {submitStatus.type === 'success' && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm flex items-start gap-2.5 max-w-3xl">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
              <span>{submitStatus.message}</span>
            </div>
          )}

          {submitStatus.type === 'error' && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-500/15 border border-red-400/30 text-red-200 text-xs sm:text-sm flex items-start gap-2.5 max-w-3xl">
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
              <span>{submitStatus.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="max-w-3xl space-y-4 lg:space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-mono uppercase text-slate-400 tracking-wider mb-1.5"
                >
                  {t('Nama Lengkap', 'Full Name')} <span className="text-[#c5a059]">*</span>
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder={t('Contoh: Budi Santoso', 'e.g. John Doe')}
                  className="w-full py-2.5 bg-transparent border-b border-white/25 focus:border-[#c5a059] text-[15px] text-white placeholder:text-slate-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-mono uppercase text-slate-400 tracking-wider mb-1.5"
                >
                  {t('Alamat Email', 'Email Address')} <span className="text-[#c5a059]">*</span>
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="email@example.com"
                  className="w-full py-2.5 bg-transparent border-b border-white/25 focus:border-[#c5a059] text-[15px] text-white placeholder:text-slate-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[11px] font-mono uppercase text-slate-400 tracking-wider mb-1.5"
              >
                {t('Subjek / Topik', 'Subject / Topic')}
              </label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                autoComplete="off"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder={t(
                  'Tawaran Kerja / Diskusi Proyek / Pertanyaan',
                  'Job Offer / Project Discussion / Inquiry'
                )}
                className="w-full py-2.5 bg-transparent border-b border-white/25 focus:border-[#c5a059] text-[15px] text-white placeholder:text-slate-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-mono uppercase text-slate-400 tracking-wider mb-1.5"
              >
                {t('Isi Pesan', 'Message')} <span className="text-[#c5a059]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                autoComplete="off"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={3}
                placeholder={t(
                  'Tuliskan pesan Anda secara rinci di sini...',
                  'Write your detailed message here...'
                )}
                className="w-full py-2.5 bg-transparent border-b border-white/25 focus:border-[#c5a059] text-[15px] text-white placeholder:text-slate-500 focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-[11px] text-slate-400 font-sans">
                {t('* Wajib diisi', '* Required fields')}
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#c5a059] text-[#0a0a0a] font-bold hover:bg-[#d8b774] transition-colors cursor-pointer disabled:opacity-50 text-xs sm:text-sm whitespace-nowrap shrink-0"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t('Mengirim...', 'Sending...')}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t('Kirim Pesan', 'Send Message')}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Hairline Divider + 4-Column Editorial Index */}
        <div className="border-t border-white/[0.12] pt-6 lg:pt-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs sm:text-sm">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2.5">
              {t('Navigasi', 'Navigation')}
            </p>
            <ul className="space-y-2.5 text-slate-200">
              <li><a href="#home" className="hover:text-[#d8b774] transition-colors">{t('Beranda', 'Home')}</a></li>
              <li><a href="#infrastructure" className="hover:text-[#d8b774] transition-colors">{t('Infrastruktur', 'Infrastructure')}</a></li>
              <li><a href="#skills" className="hover:text-[#d8b774] transition-colors">{t('Kemampuan', 'Capabilities')}</a></li>
              <li><a href="#experience" className="hover:text-[#d8b774] transition-colors">{t('Pengalaman', 'Experience')}</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-4">
              {t('Portofolio', 'Portfolio')}
            </p>
            <ul className="space-y-2.5 text-slate-200">
              <li><a href="#projects" className="hover:text-[#d8b774] transition-colors">{t('Karya & Proyek', 'Selected Works')}</a></li>
              <li><a href="#certifications" className="hover:text-[#d8b774] transition-colors">{t('Sertifikasi', 'Certifications')}</a></li>
              <li><a href="#gallery" className="hover:text-[#d8b774] transition-colors">{t('Galeri Fotografi', 'Photography')}</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-4">
              {t('Dokumen', 'Documents')}
            </p>
            <ul className="space-y-2.5 text-slate-200">
              <li>
                <a
                  href={profile.cvUrl}
                  download="CV_OSCAR_VICTORIOUS_PUTRA_TAMBUNAN_ATS.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d8b774] transition-colors"
                >
                  {t('Unduh CV', 'Download CV')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-4">
              {t('Media Sosial', 'Social Media')}
            </p>
            <ul className="space-y-2.5 text-slate-200">
              <li>
                <a
                  href={profile.instagram || 'https://instagram.com/oss_tam'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d8b774] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={profile.github || 'https://github.com/oscartambunan'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d8b774] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d8b774] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-[#d8b774] transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
