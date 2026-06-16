import type { ReactNode } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { DesktopSidePanel } from './DesktopSidePanel';
import { MobileAppBanner } from './MobileAppBanner';

export function ResponsiveChrome({ children }: { children: ReactNode }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return (
      <div className="v2-desktop-layout">
        <div className="phone-chrome">
          <div className="phone-chrome__notch" aria-hidden />
          {children}
        </div>
        <DesktopSidePanel />
      </div>
    );
  }

  return (
    <>
      {children}
      <MobileAppBanner />
    </>
  );
}
