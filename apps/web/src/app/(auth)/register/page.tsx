"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

type ProviderType = "painter" | "contractor" | "vendor";

const PROVIDER_OPTIONS: { type: ProviderType; icon: string; title: string; desc: string; docs: string[] }[] = [
  {
    type: "painter",
    icon: "🖌️",
    title: "Individual Painter",
    desc: "Register as a solo professional painter. Take up local painting jobs and build your clientele.",
    docs: ["Aadhaar Card", "PAN Card"],
  },
  {
    type: "contractor",
    icon: "🏗️",
    title: "Painting Contractor",
    desc: "Register your painting company. Manage teams, bid on big projects, residential & commercial.",
    docs: ["Aadhaar", "PAN", "GST Certificate", "Trade License", "Insurance"],
  },
  {
    type: "vendor",
    icon: "🏪",
    title: "Paint Vendor / Shop",
    desc: "Register your paint store. List your brands, products and get customer walk-ins & deliveries.",
    docs: ["Aadhaar", "PAN", "GST Certificate", "Trade License"],
  },
];

export default function RegisterChoicePage() {
  const [selected, setSelected] = useState<ProviderType | null>(null);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-orange-50 flex flex-col items-center justify-center px-4 py-16">
      <div className="text-center mb-10">
        <Link href="/" className="inline-flex items-center gap-2 mb-6">
          <span className="text-3xl">🎨</span>
          <span className="font-bold text-2xl text-brand-600">repaint.com</span>
        </Link>
        <h1 className="text-3xl font-bold text-gray-800">Join as a Service Provider</h1>
        <p className="text-gray-500 mt-2">Choose your role to get started</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full mb-8">
        {PROVIDER_OPTIONS.map((opt) => (
          <button
            key={opt.type}
            onClick={() => setSelected(opt.type)}
            className={`text-left rounded-2xl border-2 p-6 transition-all shadow-sm hover:shadow-md ${
              selected === opt.type
                ? "border-brand-500 bg-brand-50 shadow-brand-200"
                : "border-gray-200 bg-white"
            }`}
          >
            <div className="text-4xl mb-3">{opt.icon}</div>
            <h3 className="font-bold text-gray-800 mb-2">{opt.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{opt.desc}</p>
            <div className="text-xs text-gray-400">
              <strong className="text-gray-600">KYC Required:</strong>
              <ul className="mt-1 space-y-0.5">
                {opt.docs.map((d) => (
                  <li key={d} className="flex items-center gap-1">
                    <span className="text-green-500">✓</span> {d}
                  </li>
                ))}
              </ul>
            </div>
          </button>
        ))}
      </div>

      <button
        disabled={!selected}
        onClick={() => selected && router.push(`/register/${selected}`)}
        className="bg-brand-500 hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-10 py-3 rounded-xl transition-colors text-sm"
      >
        Continue as {selected ? PROVIDER_OPTIONS.find((p) => p.type === selected)?.title : "…"} →
      </button>

      <p className="text-xs text-gray-400 mt-4">
        Already registered?{" "}
        <Link href="/auth/login" className="text-brand-500 hover:underline">
          Sign in here
        </Link>
      </p>
    </div>
  );
}
