import { Outfit } from "next/font/google";
import "./globals.css";



const outfit = Outfit({
  subsets: ["latin"], weight: ["400", "500", "600", "700"]
});

export const metadata = {
  title: "Chigozie Emuchay | Full-Stack Engineer",
  description: "Full-stack engineer building scalable, thoughtful digital products.",
};

/**
 * Root layout component for the application.
 * @param {{ children: React.ReactNode }} props - The children elements to render inside the layout.
 * @returns {JSX.Element} The root layout structure.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth ">
      <body
        className={`${outfit.className} antialiased leading-7 overflow-x-hidden text-[#101014] dark:text-white`}
      >
      
         
        {children}
          
       
      </body>
    </html>
  );
}
