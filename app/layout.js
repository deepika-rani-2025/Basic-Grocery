'use client';

import React from 'react';
import { ReactQueryProvider } from '../providers/ReactQueryProvider';
import { CartProvider } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './globals.css'; 
import { Toaster } from 'react-hot-toast';
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <ReactQueryProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <Toaster position="top-right" />
          </CartProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
