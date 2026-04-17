// ─── ABIs ────────────────────────────────────────────────────────────────────
export { COMMUNITY_CONTENT_HUB_ABI, CONTENT_NFT_ABI } from './abi/index.js';

// ─── Contracts ────────────────────────────────────────────────────────────────
export { CONTRACTS, NETWORK_NAMES } from './contracts.js';
export type { SupportedChainId } from './contracts.js';

// ─── MiniPay ─────────────────────────────────────────────────────────────────
export {
  isMiniPay,
  getMiniPayChain,
  createMiniPayPublicClient,
  createMiniPayWalletClient,
  getMiniPayAddress,
  getUSDmBalance,
  getTokenBalance,
  estimateGas,
  estimateGasPrice,
  estimateFeesInUSDm,
  sendTokenTransfer,
  checkTransactionSuccess,
  USDM_ADDRESS,
  USDC_ADDRESS,
  USDT_ADDRESS,
  ERC20_ABI,
} from './minipay.js';

// ─── Wagmi config ─────────────────────────────────────────────────────────────
export {
  createContentHubWagmiConfig,
  defaultConfig,
  DEFAULT_WALLET_CONNECT_PROJECT_ID,
} from './wagmi.js';
export type { ContentHubWagmiConfigOptions } from './wagmi.js';

// ─── Divvi referrals ─────────────────────────────────────────────────────────
export {
  getDivviReferralTag,
  submitDivviReferral,
  DEFAULT_DIVVI_CONSUMER,
} from './divvi.js';

// ─── Farcaster ────────────────────────────────────────────────────────────────
export { useFarcasterContext, farcasterSdk } from './farcaster.js';

// ─── React Components ─────────────────────────────────────────────────────────
export { Navbar } from './components/index.js';
export type { NavbarProps } from './components/index.js';
