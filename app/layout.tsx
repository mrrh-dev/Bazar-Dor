import type { Metadata } from 'next';
import { Hind_Siliguri, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from './component/Navbar';
import Marquee from './component/Marquee';
import Footer from './component/Footer';
import { ToastContainer } from 'react-toastify';
import NavLinks from './component/NavLinks';

const hindSiliguri = Hind_Siliguri({
  subsets: ['latin', 'bengali'],
  weight: ['300', '400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'বাজার দর — আজকের বাজার দর এক নজরে',
  description:
    'চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার আজকের দাম, বাজারভিত্তিক তুলনা ও দামের পরিবর্তন এক জায়গায়।',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="bn"
      /*  data-theme="light" */
      className={`${hindSiliguri.className} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar navLinks={<NavLinks />} />
        <Marquee></Marquee>

        <div>{children}</div>
        <Footer></Footer>
        <ToastContainer></ToastContainer>
      </body>
    </html>
  );
}
