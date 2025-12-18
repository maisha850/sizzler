import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import ContextProvider from "@/context/ContextProvider";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const poppins = Poppins({
  weight : ["400" ,"600", "700"],
  subsets: ["latin"],
})

export const metadata = {
  title: {
    default: 'Sizzler',
    template: "%s | Sizzler"
  },
  description: "A best restaurant in Dinajpur",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased`}
      >
        <header className="bg-stone-800 px-4 py-3 flex justify-between items-center">
          <Link href={'/'}>
                    
                    {/* <Image width={120} height={30} src="/favicon.ico" alt=""  ></Image> */}
                    <Image className="rounded-full" width={120} height={10} src="/favicon.ico" alt="" ></Image>
          </Link>

          <nav className="">
            <Link prefetch={false} className="btn mr-8" href={'/foods'} >Foods</Link>
            <Link className="btn mr-8" href={'/reviews'} >Review</Link>
            <Link className="btn mr-8" href={'/feedback'} >Feedbacks</Link>
          </nav>
        </header>
        <main className="p-8 ">
          <ContextProvider>
{children}
          </ContextProvider>
  
        </main>
      
      </body>
    </html>
  );
}
