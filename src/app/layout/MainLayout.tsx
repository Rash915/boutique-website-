import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ fontFamily: "'Jost', sans-serif" }}>
      <Navbar />
      {/* Add padding-top to account for fixed navbar (h-24 = 6rem = 96px) */}
      <main className="pt-24">
        {children}
      </main>
      <Footer />
    </div>
  );
};
