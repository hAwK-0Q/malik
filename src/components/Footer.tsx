import { BRAND_ASSETS, CONTACT_INFO } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  id?: string;
}

export function Footer({ id = 'contact-footer' }: FooterProps) {
  return (
    <footer
      id={id}
      className="w-full bg-purple text-on-purple py-section-lg px-gutter-lg md:px-gutter-xl"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-gutter-xl">
        {/* Attached Logo preserved inside a crisp dark medallion */}
        <div className="rounded-xl bg-surface p-gutter-md border border-lavender/40">
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="شعار مالك MR"
            fallbackTitle="MR"
            className="h-16 w-16 md:h-20 md:w-20 object-contain"
          />
        </div>

        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-purple text-balance">
          خلّنا نبني مشروعك القادم
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg w-full pt-gutter-md border-t border-on-purple/25">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-purple/85">واتساب</span>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-title text-title-md text-on-purple hover:underline tabular-nums"
            >
              {CONTACT_INFO.whatsappDisplay}
            </a>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-purple/85">
              التواصل الاجتماعي
            </span>
            <div className="flex flex-col gap-gutter-xs items-center">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-title text-title-md text-on-purple hover:underline"
              >
                {CONTACT_INFO.instagramLabel}
              </a>
              <a
                href={CONTACT_INFO.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-title text-title-md text-on-purple hover:underline"
              >
                {CONTACT_INFO.xLabel}
              </a>
              <a
                href={CONTACT_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-title text-title-md text-on-purple hover:underline"
              >
                {CONTACT_INFO.tiktokLabel}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-purple/85">الموقع</span>
            <span className="font-title text-title-md text-on-purple">
              {CONTACT_INFO.locationShort}
            </span>
          </div>
        </div>

        <p className="font-body text-label-md text-on-purple/90 pt-gutter-md">
          © 2026 مالك (MR) — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
