'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black text-white-700 py-4 mt-auto w-full">
      <div className="max-w-7xl mx-auto text-center bg-blue-950">
        <p>© {new Date().getFullYear()} My Grocery App. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="/privacy" className="hover:underline">Privacy Policy</a>
          <a href="/terms" className="hover:underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

