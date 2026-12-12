import type {Metadata} from "next";
import Script from "next/script";
import "./globals.css";
import SiteLoader from "./SiteLoader";
import AppDownloadBar from "./AppDownloadBar";

export const metadata: Metadata = {
  title: "DriveInstructor Pro | Driving School Management Software",
  description:
    "Manage bookings, instructors, students, payments and your driving school website from one trusted platform.",
  icons: {
    icon: [{url: "/favicon.png", type: "image/png"}],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: "DU18T4o1_tcptVGp7bdZeMZikZEKzan_pW86JBogW58",
  },
  other: {
    "codex-preview": "development",
    "facebook-domain-verification": "qery1vkcubobyusk489uu0003gykdp",
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <Script id="meta-pixel" strategy="beforeInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1123241860057191');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{display: "none"}}
            alt=""
            src="https://www.facebook.com/tr?id=1123241860057191&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body>
        <SiteLoader />
        <AppDownloadBar />
        {children}
      </body>
    </html>
  );
}
