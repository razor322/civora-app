import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import type { AppKitNetwork } from '@reown/appkit-common';
import { bscTestnet } from 'wagmi/chains';
import { http } from 'wagmi';
import { QueryClient } from '@tanstack/react-query';

// WalletConnect project ID. Public fallback only works for local dev.
export const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'demo-project-id';

export const metadata = {
  name: 'CIVORA',
  description: 'Confidential campaign deal protocol',
  url: window.location.origin,
  icons: [],
};

export const networks: [AppKitNetwork, ...AppKitNetwork[]] = [bscTestnet];

export const wagmiAdapter = new WagmiAdapter({
  projectId,
  networks,
  transports: {
    [bscTestnet.id]: http(import.meta.env.VITE_BSC_TESTNET_RPC_URL || undefined),
  },
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;

export const queryClient = new QueryClient();

createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#e8a15b',
    '--w3m-color-mix': '#05060a',
    '--w3m-color-mix-strength': 40,
  },
  features: { analytics: false },
});
