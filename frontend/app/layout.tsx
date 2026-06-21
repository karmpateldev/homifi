import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar/Navbar";
// import Modal from "./components/modals/Modal";
import LoginModal from "./components/modals/LoginModal";
import SignupModal from "./components/modals/SignupModal";
import AddPropertyModal from "./components/modals/AddPropertyModal";
import SearchModal from "./components/modals/SearchModal";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HomiFi- Your Home, Anywhere",
  description: "HomiFi is web-based platform that enables users to rent out their properties or book accommodations seamlessly. This platform connects hosts with travelers, providing a secure, efficient, and user-friendly environment for short-term rentals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const content = (<h1>Karm</h1>)

  return (
    <html lang="en">
      <body className="{inter.className}">
        <Navbar />

        <div className="pt-28 mt-6">
          {children}
        </div>


        <LoginModal />
        <SignupModal />
        <AddPropertyModal />
        <SearchModal />

      </body>
    </html>
  );
}
