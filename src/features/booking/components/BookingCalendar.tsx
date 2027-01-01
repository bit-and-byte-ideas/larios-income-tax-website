import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslate } from '../../../i18n/useLocale';
import { BOOKING_URLS } from '../../../shared/constants/booking.constants';
import './BookingCalendar.css';

/**
 * The Microsoft Bookings calendar of the locale's office (San Diego in English, Tijuana in
 * Spanish), loaded only after the visitor asks for it, so Microsoft receives nothing (IP address, cookies) before then. The choice is not stored: it
 * lasts for the visit to the page. See docs/guides/compliance.md.
 */
export function BookingCalendar() {
  const locale = useLocale();
  const t = useTranslate();
  const [isShown, setIsShown] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // The button goes away when the calendar appears: move focus to the calendar, not the page.
  useEffect(() => {
    if (isShown) frameRef.current?.focus();
  }, [isShown]);

  if (isShown) {
    return (
      <div className="booking-calendar">
        <iframe
          ref={frameRef}
          src={BOOKING_URLS[locale]}
          title={t('bookOnline.frameTitle')}
          className="booking-frame"
        />
      </div>
    );
  }

  return (
    <div className="booking-calendar booking-calendar--consent">
      <p>{t('bookOnline.calendarNotice')}</p>
      <button type="button" className="show-calendar-button" onClick={() => setIsShown(true)}>
        {t('bookOnline.showCalendar')}
      </button>
    </div>
  );
}
