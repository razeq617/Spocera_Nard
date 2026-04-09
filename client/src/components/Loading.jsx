import React from 'react';
import { Loader2 } from 'lucide-react';
import './Loading.css';

export default function Loading() {
  return (
    <div className="loading-container">
      <Loader2 size={32} className="spinner" />
      <p>Loading...</p>
    </div>
  );
}
