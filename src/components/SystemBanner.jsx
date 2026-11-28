import { useEffect, useState } from 'react';

const ENV = import.meta.env.VITE_APP_ENV || 'development';
const VERSION = import.meta.env.VITE_APP_VERSION || '0.0.0';

// Dynamic system banner: environment notice + live offline notice.
export default function SystemBanner() {
  const [online, setOnline] = useState(navigator.onLine);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  let kind = null;
  let text = '';
  if (!online) {
    kind = 'offline';
    text = 'You are offline. Attendance changes will not be saved until you reconnect.';
  } else if (ENV !== 'production' && !dismissed) {
    kind = ENV === 'staging' ? 'staging' : 'development';
    text = `${ENV} build v${VERSION}. Attendance data here is test data.`;
  }
  if (!kind) return null;

  return (
    <div className={`banner banner--${kind}`} role="status">
      <span>{text}</span>
      {online && <button type="button" onClick={() => setDismissed(true)}>Dismiss</button>}
    </div>
  );
}
