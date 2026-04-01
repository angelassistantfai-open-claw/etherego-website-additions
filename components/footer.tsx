'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-white font-light text-xl">
              Ether<span className="text-[#9b8b5c]">Ego</span>
            </p>
            <p className="text-white/40 text-sm mt-1">
              The sovereign digital self
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link href="/whitepaper" className="hover:text-white transition-colors">
              Whitepaper
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              GitHub
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Discord
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-white/30 text-sm">
            © 2026 EtherEgo. Built for the open agentic web.
          </p>
        </div>
      </div>
    </footer>
  );
}
