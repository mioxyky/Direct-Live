import "./globals.css";

export const metadata = {
  title: "Direct Live — Heure locale",
  description: "L’heure locale en direct, simplement.",
  icons: { icon: "/logo.svg?v=2" },
};

const themeInit = `try{var t=localStorage.getItem("direct-live-theme");if(["auto","light","dark","oled"].includes(t))document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return <html lang="fr" data-theme="auto" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head><body>{children}</body></html>;
}
