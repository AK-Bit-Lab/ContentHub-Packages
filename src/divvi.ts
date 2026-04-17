import { getReferralTag, submitReferral } from '@divvi/referral-sdk';

export const DEFAULT_DIVVI_CONSUMER = '0x7C98ab80D060cA57DD067712d0eD084A58f69c49' as const;

export function getDivviReferralTag(
  userAddress: string,
  consumer: string = DEFAULT_DIVVI_CONSUMER,
): string {
  try {
    return getReferralTag({
      user: userAddress as `0x${string}`,
      consumer: consumer as `0x${string}`,
    });
  } catch (error) {
    console.error('Failed to generate Divvi referral tag:', error);
    return '0x';
  }
}

export async function submitDivviReferral(txHash: string, chainId: number): Promise<void> {
  try {
    await submitReferral({
      txHash: txHash as any,
      chainId,
    });
  } catch (error) {
    console.error('Failed to submit Divvi referral:', error);
  }
}
