"use client";

import {useEffect, useState} from "react";

// Paste the real store links here once the app is published.
const APP_STORE_URL =
  "https://apps.apple.com/au/app/instructor-hub-network/id6795927433";
const GOOGLE_PLAY_URL = "";

const STORAGE_KEY = "hub-app-bar-dismissed";

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.37 1.43c0 1.14-.42 2.2-1.25 3.05-.9.93-1.98 1.47-3.15 1.38a3.2 3.2 0 0 1 1.3-2.7c.9-.72 2-1.1 3.1-1.73zM20.5 17.1c-.55 1.27-.81 1.84-1.52 2.96-1 1.56-2.4 3.5-4.14 3.52-1.55.02-1.95-1-4.05-.99-2.1.01-2.54 1.01-4.1.99-1.74-.02-3.07-1.77-4.07-3.33C-.3 15.8-.6 10.9 1.1 8.3c1.2-1.84 3.1-2.92 4.88-2.92 1.81 0 2.95 1 4.45 1 1.45 0 2.34-1 4.44-1 1.59 0 3.27.87 4.47 2.37-3.93 2.15-3.29 7.76.16 9.35z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.6 1.8c-.3.3-.5.8-.5 1.4v17.6c0 .6.2 1.1.5 1.4l.1.1 9.9-9.9v-.2L3.7 1.7l-.1.1zM17 15.6l-3.3-3.3v-.2L17 8.8l.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.4l-3.9 2.2-.1-.1zM13.7 12.2L3.6 22.2c.4.4 1 .4 1.7.1l11.7-6.7-3.3-3.4zM13.7 11.8L17 8.4 5.3 1.7c-.7-.4-1.3-.3-1.7.1l10.1 10z" />
  </svg>
);

function StoreButton({
  href,
  label,
  store,
  icon,
}: {
  href: string;
  label: string;
  store: string;
  icon: React.ReactNode;
}) {
  const inner = (
    <>
      {icon}
      <span>
        <small>{href ? label : "Coming soon"}</small>
        <b>{store}</b>
      </span>
    </>
  );
  if (!href) {
    return (
      <span className="appBarStore isSoon" aria-disabled="true">
        {inner}
      </span>
    );
  }
  return (
    <a className="appBarStore" href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  );
}

export default function AppDownloadBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "1") setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <aside className="appBar" aria-label="Download the Instructor Hub app">
      <div className="appBarInner">
        <div className="appBarCopy">
          <span className="appBarIcon" aria-hidden="true">
            <img src="/instructor-hub-app-icon.png" alt="" width={38} height={38} />
          </span>
          <span className="appBarText">
            <b>Get Instructor Hub app</b>
            <small>Your lessons, calendars and schools in your pocket.</small>
          </span>
        </div>
        <div className="appBarActions">
          <StoreButton
            href={APP_STORE_URL}
            label="Download on the"
            store="App Store"
            icon={<AppleIcon />}
          />
          <StoreButton
            href={GOOGLE_PLAY_URL}
            label="Get it on"
            store="Google Play"
            icon={<PlayIcon />}
          />
        </div>
        <button type="button" className="appBarClose" onClick={dismiss} aria-label="Dismiss">
          ×
        </button>
      </div>
    </aside>
  );
}
