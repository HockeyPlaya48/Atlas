"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { RefreshCw, ExternalLink, Copy, Check } from "lucide-react";

const BASE_RPC = "https://mainnet.base.org";
const WETH_ADDRESS = "0x4200000000000000000000000000000000000006";

const AGENT_WALLETS = [
  {
    agent: "Nexus",
    icon: "🕸️",
    wallets: [
      {
        label: "MineBEAN EOA",
        address: "0xD51E89d4cE0ffa47A38BfbC63915a81214F1fF53",
        note: "Grid deploys only",
      },
      {
        label: "Bankr EVM",
        address: "0x36f61a845ae90064b175f85f9962df7e250569cf",
        note: "General trading",
      },
      {
        label: "NEXUS Fee Wallet",
        address: "0x2D5bE875653130C8F31948C35d90D45DE58c9cFB",
        note: "$NEXUS trading fees",
      },
    ],
  },
  {
    agent: "Vex",
    icon: "🤖",
    wallets: [
      {
        label: "Trading Wallet",
        address: "0xc1cfe0FcFC907ab40d929AFc3cB37eB7ee27294A",
        note: "Spot trading, MineBEAN",
      },
    ],
  },
];

type Balances = { eth: string; weth: string };
type AllBalances = Record<string, Balances | null>;

async function jsonRpc(method: string, params: unknown[]) {
  const res = await fetch(BASE_RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = await res.json();
  return json.result;
}

function hexToEth(hex: string): string {
  return (Number(BigInt(hex ?? "0x0")) / 1e18).toFixed(4);
}

async function erc20Balance(token: string, wallet: string): Promise<string> {
  const padded = wallet.slice(2).toLowerCase().padStart(64, "0");
  const result = await jsonRpc("eth_call", [
    { to: token, data: "0x70a08231000000000000000000000000" + padded },
    "latest",
  ]);
  return (Number(BigInt(result ?? "0x0")) / 1e18).toFixed(4);
}

async function fetchBalances(address: string): Promise<Balances> {
  const [ethHex, weth] = await Promise.all([
    jsonRpc("eth_getBalance", [address, "latest"]),
    erc20Balance(WETH_ADDRESS, address),
  ]);
  return { eth: hexToEth(ethHex), weth };
}

function shortAddr(addr: string) {
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

export default function WalletsPage() {
  const [balances, setBalances] = useState<AllBalances>({});
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const result: AllBalances = {};
    const allWallets = AGENT_WALLETS.flatMap((a) => a.wallets.map((w) => w.address));
    await Promise.all(
      allWallets.map(async (addr) => {
        result[addr] = await fetchBalances(addr).catch(() => null);
      })
    );
    setBalances(result);
    setLastUpdated(new Date());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function copy(addr: string) {
    navigator.clipboard.writeText(addr);
    setCopied(addr);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-zinc-500 hover:text-white transition-colors">
              &larr; Dashboard
            </Link>
            <span className="text-zinc-700">/</span>
            <span className="text-sm font-medium">Agent Wallets</span>
          </div>
          <button
            onClick={load}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs text-zinc-300 hover:text-white transition disabled:opacity-50"
          >
            <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Agent Wallets</h1>
            <p className="text-sm text-zinc-500 mt-1">Live balances — Base Mainnet</p>
          </div>
          {lastUpdated && (
            <span className="text-xs text-zinc-600">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}
        </div>

        <div className="space-y-8">
          {AGENT_WALLETS.map((agent) => (
            <div key={agent.agent}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{agent.icon}</span>
                <h2 className="text-lg font-semibold">{agent.agent}</h2>
              </div>

              <div className="space-y-3">
                {agent.wallets.map((wallet) => {
                  const b = balances[wallet.address];
                  return (
                    <div
                      key={wallet.address}
                      className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
                    >
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{wallet.label}</span>
                            <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400">
                              {wallet.note}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="font-mono text-xs text-zinc-400">
                              {shortAddr(wallet.address)}
                            </span>
                            <button
                              onClick={() => copy(wallet.address)}
                              className="text-zinc-600 hover:text-zinc-300 transition"
                              title="Copy address"
                            >
                              {copied === wallet.address
                                ? <Check size={11} className="text-green-400" />
                                : <Copy size={11} />}
                            </button>
                            <a
                              href={`https://basescan.org/address/${wallet.address}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-zinc-600 hover:text-zinc-300 transition"
                              title="View on BaseScan"
                            >
                              <ExternalLink size={11} />
                            </a>
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          {loading && !b ? (
                            <span className="text-xs text-zinc-600 animate-pulse">Loading...</span>
                          ) : b ? (
                            <>
                              <div className="text-right">
                                <p className="text-[10px] text-zinc-600 uppercase tracking-wide">ETH</p>
                                <p className="font-mono text-sm font-semibold text-white">{b.eth}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[10px] text-zinc-600 uppercase tracking-wide">WETH</p>
                                <p className="font-mono text-sm font-semibold text-blue-300">{b.weth}</p>
                              </div>
                            </>
                          ) : (
                            <span className="text-xs text-red-400">Failed to load</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
