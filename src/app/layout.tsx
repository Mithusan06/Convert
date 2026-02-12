import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Triply | Explore Sri Lanka - Your Trusted Travel Partner",
  description: "Discover the Pearl of the Indian Ocean with Triply - Your trusted partner for authentic Sri Lankan travel experiences. Book cultural tours, wildlife safaris, beach holidays & more.",
  keywords: "Sri Lanka travel, Sri Lanka tours, Sigiriya, Kandy, Galle, Ella, Yala Safari, Sri Lanka holiday packages, Triply",
  icons: {
    icon: "/images/Triply Logo.png",
    shortcut: "/images/Triply Logo.png",
  },
  openGraph: {
    title: "Triply | Explore Sri Lanka",
    description: "Discover the Pearl of the Indian Ocean with Triply",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* CSS Files */}
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/bootstrap-select.min.css" />
        <link rel="stylesheet" href="/css/font-awesome.min.css" />
        <link rel="stylesheet" href="/css/feather.css" />
        <link rel="stylesheet" href="/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/css/magnific-popup.min.css" />
        <link rel="stylesheet" href="/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/css/bootstrap-datetimepicker.css" />
        <link rel="stylesheet" href="/css/bootstrap-icons.css" />
        <link rel="stylesheet" href="/css/lc_lightbox.css" />
        <link rel="stylesheet" href="/css/bootstrap-slider.min.css" />
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body>
        {children}

        {/* JavaScript Files */}
        <Script src="/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/js/popper.min.js" strategy="afterInteractive" />
        <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />
        <Script src="/js/bootstrap-select.min.js" strategy="afterInteractive" />
        <Script src="/js/magnific-popup.min.js" strategy="afterInteractive" />
        <Script src="/js/waypoints.min.js" strategy="afterInteractive" />
        <Script src="/js/counterup.min.js" strategy="afterInteractive" />
        <Script src="/js/isotope.pkgd.min.js" strategy="afterInteractive" />
        <Script src="/js/imagesloaded.pkgd.min.js" strategy="afterInteractive" />
        <Script src="/js/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/js/theia-sticky-sidebar.js" strategy="afterInteractive" />
        <Script src="/js/jquery.bootstrap-touchspin.js" strategy="afterInteractive" />
        <Script src="/js/lc_lightbox.lite.js" strategy="afterInteractive" />
        <Script src="/js/bootstrap-slider.min.js" strategy="afterInteractive" />
        <Script src="/js/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/js/img-parallax.js" strategy="afterInteractive" />
        <Script src="/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/js/moment.min.js" strategy="afterInteractive" />
        <Script src="/js/bootstrap-datetimepicker.min.js" strategy="afterInteractive" />
        <Script src="/js/custom.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
