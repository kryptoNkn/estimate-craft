import '../styles/globals.scss';
import Topbar from './Topbar/Topbar';
import SiteFooter from './SiteFooter/SiteFooter';
import Providers from '@/components/Providers';
import { Montserrat, Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-serif',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: 'AURA ARCH — Архитектура и 3D-конструктор',
  description: '3D-конфигуратор фасадов, этажности и материалов для домов бюро AURA ARCH',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>
        <Providers>
          <Topbar />
          <main>{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
