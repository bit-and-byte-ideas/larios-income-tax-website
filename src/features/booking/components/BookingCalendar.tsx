import { useEffect, useRef, useState } from 'react';
import { useTranslate } from '../../../i18n/useLocale';
import { BOOKING_URL } from '../../../shared/constants/booking.constants';
import './BookingCalendar.css';

/**
 * The San Diego office's Microsoft Bookings calendar, loaded only after the visitor asks for it,
 * so Microsoft receives nothing (IP address, cookies) before then. The choice is not stored: it
 * lasts for the visit to the page. See docs/guides/compliance.md.
 */
export function BookingCalendar() {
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
          src={BOOKING_URL}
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
