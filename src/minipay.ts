import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  formatEther,
  encodeFunctionData,
  parseUnits,
  fromHex,
  type Address,
  type PublicClient,
  type WalletClient,
} from 'viem';
import { celo, celoSepolia } from 'viem/chains';

// ─── Constants ────────────────────────────────────────────────────────────────

export const USDM_ADDRESS: Address = '0x765DE816845861e75A25fCA122bb6898B8B1282a';
export const USDC_ADDRESS: Address = '0xcebA9300f2b948710d2653dD7B07f33A8B32118C';
export const USDT_ADDRESS: Address = '0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e';

export const ERC20_ABI = [
  {
    type: 'function',
    name: 'balanceOf',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'transfer',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'recipient', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    type: 'function',
    name: 'decimals',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint8' }],
  },
] as const;

// ─── Environment helpers ──────────────────────────────────────────────────────

export function isMiniPay(): boolean {
  if (typeof window === 'undefined') return false;
  return !!(window.ethereum && (window.ethereum as any).isMiniPay);
}

export function getMiniPayChain() {
  return celo;
}

// ─── Client factories ─────────────────────────────────────────────────────────

export function createMiniPayPublicClient(testnet = false): PublicClient {
  return createPublicClient({
    chain: testnet ? celoSepolia : celo,
    transport: http(),
  }) as unknown as PublicClient;
}

export function createMiniPayWalletClient(testnet = false): WalletClient {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('MiniPay wallet not available');
  }
  return createWalletClient({
    chain: testnet ? celoSepolia : celo,
    transport: custom(window.ethereum),
  }) as unknown as WalletClient;
}

// ─── Account ─────────────────────────────────────────────────────────────────

export async function getMiniPayAddress(): Promise<Address | null> {
  if (!isMiniPay()) return null;
  const accounts = (await (window.ethereum as any).request({
    method: 'eth_requestAccounts',
    params: [],
  })) as Address[];
  return accounts[0] ?? null;
}

// ─── Balances ─────────────────────────────────────────────────────────────────

export async function getUSDmBalance(
  publicClient: any,
  address: Address,
): Promise<string> {
  const raw = await publicClient.readContract({
    abi: ERC20_ABI,
    address: USDM_ADDRESS,
    functionName: 'balanceOf',
    args: [address],
  });
  return formatEther(raw);
}

export async function getTokenBalance(
  publicClient: any,
  tokenAddress: Address,
  walletAddress: Address,
): Promise<string> {
  const raw: bigint = await publicClient.readContract({
    abi: ERC20_ABI,
    address: tokenAddress,
    functionName: 'balanceOf',
    args: [walletAddress],
  });
  const decimals: number = await publicClient.readContract({
    abi: ERC20_ABI,
    address: tokenAddress,
    functionName: 'decimals',
  });
  const divisor = BigInt(10) ** BigInt(decimals);
  const whole = raw / divisor;
  const fraction = raw % divisor;
  return `${whole}.${fraction.toString().padStart(Number(decimals), '0').slice(0, 6)}`;
}

// ─── Gas estimation ───────────────────────────────────────────────────────────

export async function estimateGas(
  publicClient: any,
  transaction: {
    account: Address;
    to: Address;
    value?: bigint | `0x${string}`;
    data?: `0x${string}`;
  },
  feeCurrency?: Address,
): Promise<bigint> {
  return publicClient.estimateGas({
    ...transaction,
    ...(feeCurrency ? { feeCurrency } : {}),
  } as any);
}

export async function estimateGasPrice(
  publicClient: any,
  feeCurrency?: Address,
): Promise<`0x${string}`> {
  return publicClient.request({
    method: 'eth_gasPrice',
    params: feeCurrency ? ([feeCurrency] as any) : [],
  });
}

export async function estimateFeesInUSDm(
  publicClient: any,
  transaction: { account: Address; to: Address; value?: `0x${string}`; data?: `0x${string}` },
): Promise<string> {
  const gasLimit = await estimateGas(publicClient, transaction, USDM_ADDRESS);
  const gasPriceHex = await estimateGasPrice(publicClient, USDM_ADDRESS);
  const gasPrice = fromHex(gasPriceHex, 'bigint');
  return formatEther(gasLimit * gasPrice);
}

// ─── Transfers ────────────────────────────────────────────────────────────────

export async function sendTokenTransfer(
  walletClient: any,
  publicClient: any,
  tokenAddress: Address,
  receiver: Address,
  amount: string,
  decimals = 18,
  feeCurrency?: Address,
) {
  const hash = await walletClient.sendTransaction({
    to: tokenAddress,
    data: encodeFunctionData({
      abi: ERC20_ABI,
      functionName: 'transfer',
      args: [receiver, parseUnits(amount, decimals)],
    }),
    chain: walletClient.chain,
    account: walletClient.account!,
    ...(feeCurrency ? { feeCurrency } : {}),
  } as any);

  return publicClient.waitForTransactionReceipt({ hash });
}

// ─── Transaction status ───────────────────────────────────────────────────────

export async function checkTransactionSuccess(
  publicClient: any,
  txHash: `0x${string}`,
): Promise<boolean> {
  const receipt = await publicClient.getTransactionReceipt({ hash: txHash });
  return receipt.status === 'success';
}
