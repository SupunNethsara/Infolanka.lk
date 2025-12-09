import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '@/App';
import '@/index.css';
import 'react-quill/dist/quill.snow.css';
import { AuthProvider } from './contexts/SupabaseAuthContext';
import { SupabaseProvider } from './contexts/SupabaseContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      <AuthProvider>
        <SupabaseProvider>
          <App />
        </SupabaseProvider>
      </AuthProvider>
    </BrowserRouter>
  </>
);