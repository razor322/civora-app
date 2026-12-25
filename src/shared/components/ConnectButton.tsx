import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { Button } from '@/shared/components/Button';

export function ConnectButton() {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();

  return (
    <Button variant="outline" onClick={() => open()}>
      {isConnected && address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Connect Wallet'}
    </Button>
  );
}
