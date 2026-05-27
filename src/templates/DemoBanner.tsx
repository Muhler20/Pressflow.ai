import { useTranslations } from 'next-intl';
import { StickyBanner } from '@/features/landing/StickyBanner';
import { Link } from '@/libs/I18nNavigation';

export const DemoBanner = () => {
  const t = useTranslations('DemoBanner');

  return (
    <StickyBanner>
      {t('message')}
      {' '}
      <Link href="/sign-up">{t('cta')}</Link>
    </StickyBanner>
  );
};
