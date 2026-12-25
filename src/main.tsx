import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { MotionConfig } from 'framer-motion';
import { router } from '@/pages/route';
import { WalletProvider } from '@/shared/lib/wallet/WalletProvider';
import './shared/styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <WalletProvider>
        <RouterProvider router={router} />
      </WalletProvider>
    </MotionConfig>
  </StrictMode>,
);
