'use client';

import React, { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('Error boundary caught error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-red-50 p-4">
      <div className="bg-white shadow-md rounded p-8 max-w-md text-center">
        <h1 className="text-2xl font-bold text-red-700 mb-4">Oops! Something went wrong.</h1>
        <p className="text-gray-700 mb-6">{error?.message || 'Unexpected error occurred.'}</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
