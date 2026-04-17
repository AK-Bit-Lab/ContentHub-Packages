import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    contracts: 'src/contracts.ts',
    minipay: 'src/minipay.ts',
    wagmi: 'src/wagmi.ts',
    divvi: 'src/divvi.ts',
    farcaster: 'src/farcaster.ts',
    'components/index': 'src/components/index.ts',
    'abi/index': 'src/abi/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: [
    'react',
    'react-dom',
    'next',
    'next/link',
    '@rainbow-me/rainbowkit',
  ],
  // Components contain JSX
  treeshake: true,
  tsconfig: 'tsconfig.json',
});
