import React from "react";

export function ServiceCategoryIcon({ id }: { id: string }) {
  switch (id) {
    case "interior":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <rect x="8" y="10" width="24" height="10" rx="2.5" fill="#2DD4BF" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M32 15H36C37.1 15 38 15.9 38 17V22C38 23.1 37.1 24 36 24H24V29" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="21" y="29" width="6" height="11" rx="2" fill="#FBBF24" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M12 10V16" stroke="#CCFBF1" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "exterior":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <path d="M8 22L24 9L40 22V39H8V22Z" fill="#F0FDFA" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 23L24 8L42 23" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="19" y="26" width="10" height="13" rx="1.5" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="13" y="21" width="5" height="5" rx="1" fill="#5EEAD4" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="30" y="21" width="5" height="5" rx="1" fill="#5EEAD4" stroke="#0F172A" strokeWidth="1.5" />
        </svg>
      );
    case "waterproofing":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <path d="M24 8C24 8 13 20.5 13 28.5C13 34.85 17.92 40 24 40C30.08 40 35 34.85 35 28.5C35 20.5 24 8 24 8Z" fill="#2DD4BF" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M19 30C19 32.76 21.24 35 24 35" stroke="#F0FDFA" strokeWidth="2" strokeLinecap="round" />
          <path d="M35 12L38 15M38 12L35 15" stroke="#0D9488" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "texture":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <rect x="9" y="9" width="30" height="30" rx="4" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M14 16C17 13 21 19 24 16C27 13 31 19 34 16" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 24C17 21 21 27 24 24C27 21 31 27 34 24" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 32C17 29 21 35 24 32C27 29 31 35 34 32" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "wood":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <rect x="11" y="10" width="26" height="12" rx="2" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M15 22H33V27C33 28.1 32.1 29 31 29H17C15.9 29 15 28.1 15 27V22Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="21" y="29" width="6" height="10" rx="2" fill="#D97706" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M16 10V16M22 10V15M28 10V16" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "rental":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <rect x="10" y="14" width="22" height="24" rx="2.5" fill="#CCFBF1" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M16 14V11C16 9.9 16.9 9 18 9H24C25.1 9 26 9.9 26 11V14" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M16 23L20 27L28 19" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="34" cy="32" r="6" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M34 29V32L36 33.5" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "commercial":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <rect x="9" y="11" width="18" height="28" rx="2" fill="#CCFBF1" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="27" y="19" width="12" height="20" rx="2" fill="#5EEAD4" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M14 17H16M20 17H22M14 23H16M20 23H22M14 29H16M20 29H22M31 25H35M31 31H35" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
          <path d="M13 35L29 19L33 23L17 39H13V35Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M27 17L32 12C33.1 10.9 34.9 10.9 36 12L38 14C39.1 15.1 39.1 16.9 38 18L33 23L27 17Z" fill="#14B8A6" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M10 14H22M10 20H18" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
