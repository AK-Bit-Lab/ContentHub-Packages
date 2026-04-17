'use client';

import React, { useEffect, useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useConnect } from 'wagmi';
import { injected } from 'wagmi/connectors';

export interface NavbarProps {
  /** App name shown in the logo text */
  appName?: string;
  /** Logo image src */
  logoSrc?: string;
  /** Additional nav links beyond the defaults */
  extraLinks?: Array<{ href: string; label: string }>;
}

export function Navbar({ appName = 'ContentHub', logoSrc = '/favicon.svg', extraLinks = [] }: NavbarProps) {
  const { isConnected } = useAccount();
  const { connect } = useConnect();
  const [hideConnectBtn, setHideConnectBtn] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.ethereum && (window.ethereum as any).isMiniPay) {
      setHideConnectBtn(true);
      connect({ connector: injected({ target: 'metaMask' }) });
    }
  }, [connect]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2">
            <img src={logoSrc} alt={appName} className="w-8 h-8" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              {appName}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            <a href="/gallery" className="text-gray-300 hover:text-white transition-colors">Gallery</a>
            <a href="/upload" className="text-gray-300 hover:text-white transition-colors">Upload</a>
            <a href="/mint" className="text-gray-300 hover:text-white transition-colors">Mint NFT</a>
            {isConnected && (
              <a href="/profile" className="text-gray-300 hover:text-white transition-colors">Profile</a>
            )}
            {hideConnectBtn && (
              <a href="/minipay" className="text-yellow-400 hover:text-yellow-300 transition-colors font-medium">
                MiniPay
              </a>
            )}
            {extraLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-gray-300 hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {hideConnectBtn ? (
              <span className="text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 rounded-full px-3 py-1 font-medium">
                MiniPay
              </span>
            ) : (
              <ConnectButton />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
