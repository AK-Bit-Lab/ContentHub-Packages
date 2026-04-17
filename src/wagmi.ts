import { http, createConfig } from 'wagmi';
import { base, celo, celoSepolia } from 'wagmi/chains';
import { coinbaseWallet, metaMask, walletConnect, injected } from 'wagmi/connectors';

export const DEFAULT_WALLET_CONNECT_PROJECT_ID = '8b50179539f8beea2f4a0c070d058d77';

export interface ContentHubWagmiConfigOptions {
  walletConnectProjectId?: string;
}

export function createContentHubWagmiConfig(options: ContentHubWagmiConfigOptions = {}) {
  const projectId = options.walletConnectProjectId ?? DEFAULT_WALLET_CONNECT_PROJECT_ID;

  return createConfig({
    chains: [base, celo, celoSepolia],
    connectors: [
      injected(),
      metaMask(),
      coinbaseWallet({ appName: 'ContentHub' }),
      walletConnect({ projectId }),
    ],
    transports: {
      [base.id]: http(),
      [celo.id]: http(),
      [celoSepolia.id]: http(),
    },
    ssr: true,
  });
}

export const defaultConfig = createContentHubWagmiConfig();
