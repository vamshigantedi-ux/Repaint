"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  MapPin,
  ChevronDown,
  Search,
  ShoppingCart,
  Receipt,
  User,
  Wallet,
  LogOut,
  Check,
  Star,
  Navigation,
  X,
  Paintbrush,
  ShieldCheck,
  Clock,
  ChevronRight,
  Plus,
  Trash2,
  Calculator,
  PhoneCall,
  CheckCircle2,
  Package,
  Palette,
  Menu,
} from "lucide-react";
import { PaintEstimator } from "@/components/estimator/PaintEstimator";
import { ServiceCategoryIcon } from "@/components/home/ServiceCategoryIcons";

type Role = "customer" | "painter" | "contractor" | "vendor";
type PackageCategory = "all" | "consultation" | "unfurnished" | "furnished" | "rooms";

interface PaintingPackage {
  id: string;
  category: Exclude<PackageCategory, "all">;
  title: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  duration: string;
  bullets: string[];
  details: string;
  popular?: boolean;
}

const CITIES = [
  { name: "Hyderabad", area: "Kachiguda, Jubilee Hills", icon: "🕌" },
  { name: "Bangalore", area: "Indiranagar, Koramangala", icon: "🏛️" },
  { name: "Mumbai", area: "Bandra, Andheri West", icon: "🌊" },
  { name: "Chennai", area: "Adyar, T. Nagar", icon: "🛕" },
  { name: "Pune", area: "Kothrud, Baner", icon: "🏰" },
  { name: "Gurgaon", area: "DLF Phase 3, Cyber City", icon: "🏢" },
  { name: "Delhi", area: "South Extension, Dwarka", icon: "🗼" },
  { name: "Noida", area: "Sector 62, Sector 18", icon: "🌆" },
  { name: "Kolkata", area: "Salt Lake, Park Street", icon: "🌉" },
  { name: "Ahmedabad", area: "Satellite, Navrangpura", icon: "🕌" },
  { name: "Jaipur", area: "Malviya Nagar, Vaishali", icon: "🏯" },
  { name: "Surat", area: "Vesu, Adajan", icon: "💎" },
];

const SERVICE_CATEGORIES = [
  {
    id: "interior",
    label: "Interior Painting",
    service: "Interior Painting",
    subServices: [
      { name: "Full Home Interior", desc: "Walls, ceilings & trims with low-odor emulsion", tag: "Popular" },
      { name: "1–3 Room Refresh", desc: "1-day turnaround for living rooms or bedrooms", tag: "Quick" },
      { name: "Rental Move-Out Repaint", desc: "Clean white & neutral coats for handover", tag: "Value" },
    ],
  },
  {
    id: "exterior",
    label: "Exterior Painting",
    service: "Exterior Painting",
    subServices: [
      { name: "Weatherproof Exterior", desc: "Rain & sun-resistant Apex / WeatherCoat", tag: "10 Yr Warranty" },
      { name: "Villa & Facade Coat", desc: "Scaffolding, crack-filling & exterior crew", tag: "Full Crew" },
      { name: "Gate & Boundary Paint", desc: "Anti-rust primer & weather-shield enamel", tag: "Add-on" },
    ],
  },
  {
    id: "waterproofing",
    label: "Waterproofing",
    service: "Waterproofing",
    subServices: [
      { name: "Terrace & Roof Sealing", desc: "Elastomeric coating to stop roof leaks & heat", tag: "Leak Proof" },
      { name: "Damp & Seepage Fix", desc: "Salt-peter treatment & Dr. Fixit damp-lock", tag: "Damp Care" },
      { name: "Bathroom Tile Grouting", desc: "Waterproof epoxy grouting without breaking tiles", tag: "No-Break" },
    ],
  },
  {
    id: "texture",
    label: "Textures & Stencils",
    service: "Texture & Stencil",
    subServices: [
      { name: "Accent Feature Wall", desc: "Metallic, velvet, or hand-troweled textures", tag: "Feature Wall" },
      { name: "Custom Wall Stencils", desc: "Clean geometric or floral designs for bedrooms", tag: "Custom" },
      { name: "Stucco & Lime Finish", desc: "Smooth stone-like polish for living rooms", tag: "Signature" },
    ],
  },
  {
    id: "wood",
    label: "Wood & Metal",
    service: "Wood & Metal",
    subServices: [
      { name: "PU & Melamine Polish", desc: "Doors, wardrobes & dining tables in matte or gloss", tag: "Wood Care" },
      { name: "Grill & Gate Enamel", desc: "Sanding, red-oxide primer & satin enamel", tag: "Anti-Rust" },
    ],
  },
  {
    id: "rental",
    label: "Rental Repaint",
    service: "Rental / Repaint",
    subServices: [
      { name: "1 BHK Express Repaint", desc: "Finished within 24 hours with basic touch-ups", tag: "24h" },
      { name: "2 BHK / 3 BHK Handover", desc: "Includes nail-hole putty & clean finish", tag: "Handover" },
    ],
  },
  {
    id: "commercial",
    label: "Commercial",
    service: "Commercial Painting",
    subServices: [
      { name: "Office & Studio Spaces", desc: "Weekend & after-hours odorless painting", tag: "After-Hours" },
      { name: "Clinics & Shops", desc: "Washable scuff-resistant wall finishes", tag: "Washable" },
    ],
  },
  {
    id: "putty",
    label: "Putty & Repair",
    service: "Wall Putty & Repair",
    subServices: [
      { name: "2-Coat Wall Putty", desc: "Smooth leveling for uneven plaster walls", tag: "Smooth Base" },
      { name: "Crack & Plaster Patching", desc: "Mesh-tape crack repair & primer coat", tag: "Repair" },
    ],
  },
];

const PAINTING_PACKAGES: PaintingPackage[] = [
  {
    id: "pkg-consult",
    category: "consultation",
    title: "Home Visit & Laser Measurement",
    subtitle: "60 mins • Exact wall area & dampness check",
    price: 0,
    priceLabel: "Free",
    duration: "60 mins",
    bullets: [
      "Accurate laser measurement of walls and ceilings",
      "Moisture meter check for hidden dampness or seepage",
      "Shade card walkthrough with a written fixed quote",
    ],
    details:
      "A senior supervisor visits at your chosen time, measures every room with a laser tool, checks wall health, and leaves you with a clear itemized quote—no follow-up spam.",
    popular: true,
  },
  {
    id: "pkg-unfurn-1bhk",
    category: "unfurnished",
    title: "Unfurnished 1 BHK Full Home",
    subtitle: "2–3 Days • 2 coats emulsion + touch-up putty",
    price: 10499,
    priceLabel: "₹10,499",
    duration: "2–3 Days",
    bullets: [
      "Living room, 1 bedroom, kitchen & ceilings",
      "1 coat primer + 2 coats washable interior emulsion",
      "Floor, window frame & switchboard cleanup included",
    ],
    details:
      "Best for empty flats before moving in or after tenants leave. Includes nail-hole putty, sanding, primer, and two coats of Asian Paints, Berger, or Dulux emulsion.",
  },
  {
    id: "pkg-unfurn-2bhk",
    category: "unfurnished",
    title: "Unfurnished 2 BHK Full Home",
    subtitle: "3–4 Days • 2 coats emulsion + spot putty",
    price: 17999,
    priceLabel: "₹17,999",
    duration: "3–4 Days",
    bullets: [
      "Living/dining, 2 bedrooms, kitchen & ceilings",
      "Sealed paint tins opened in front of you",
      "1-year workmanship & peeling warranty",
    ],
    details:
      "Complete repaint for empty 2 BHK apartments up to 1,100 sq.ft. carpet area. Includes masking of frames and a final supervisor inspection before handover.",
  },
  {
    id: "pkg-furn-1bhk",
    category: "furnished",
    title: "Furnished 1 BHK (With Masking)",
    subtitle: "2–3 Days • Furniture covered + low-odor paint",
    price: 10999,
    priceLabel: "₹10,999",
    duration: "2–3 Days",
    bullets: [
      "Sofas, beds, and wardrobes covered with fresh plastic sheets",
      "Vacuum-assisted sanding to keep dust off your belongings",
      "Quick-dry, low-VOC paint safe for kids and elders",
    ],
    details:
      "Built for homes where families are currently staying. Our crew moves light furniture to the center, masks everything neatly, and tidies up before leaving each evening.",
  },
  {
    id: "pkg-furn-2bhk",
    category: "furnished",
    title: "Furnished 2 BHK (With Masking)",
    subtitle: "4–5 Days • Washable luxury emulsion + full masking",
    price: 19499,
    priceLabel: "₹19,499",
    duration: "4–5 Days",
    popular: true,
    bullets: [
      "Complete furniture masking & end-of-day room cleanup",
      "2 coats stain-resistant emulsion + fresh ceiling coat",
      "Dedicated site supervisor from day one to handover",
    ],
    details:
      "Our most booked family package. Includes dust-controlled sanding, stain-washable luxury paint, and a 1-year service warranty.",
  },
  {
    id: "pkg-furn-3bhk",
    category: "furnished",
    title: "Furnished 3 BHK Full Home",
    subtitle: "5–6 Days • Luxury emulsion + 1 accent wall",
    price: 26999,
    priceLabel: "₹26,999",
    duration: "5–6 Days",
    bullets: [
      "3 bedrooms, hall, dining, kitchen & balconies",
      "1 feature accent wall or texture included at no extra cost",
      "Full masking, deep cleanup & 1-year warranty",
    ],
    details:
      "End-to-end repainting for occupied 3 BHK homes, including a custom accent wall in your living area or master bedroom.",
  },
  {
    id: "pkg-1room",
    category: "rooms",
    title: "Single Room Refresh",
    subtitle: "1 Day • Same-day completion",
    price: 4999,
    priceLabel: "₹4,999",
    duration: "1 Day",
    bullets: [
      "4 walls + ceiling up to 250 sq.ft. wall area",
      "Minor crack filling, primer & 2 coats fresh paint",
      "Furniture covered & room ready by evening",
    ],
    details:
      "Great when only a kids room, guest bedroom, or study needs a fresh color without disturbing the rest of the house.",
  },
  {
    id: "pkg-2rooms",
    category: "rooms",
    title: "Any 2 Rooms Combo",
    subtitle: "2 Days • Living + Bedroom or 2 Bedrooms",
    price: 9499,
    priceLabel: "₹9,499",
    duration: "2 Days",
    bullets: [
      "Any 2 rooms up to 550 sq.ft. wall area",
      "Spot putty, sanding, primer & 2 finish coats",
      "Choice of matte, satin, or washable sheen",
    ],
    details:
      "A practical option when your living room and primary bedroom need freshening up.",
  },
];

const PAINT_BRANDS = [
  {
    name: "Asian Paints",
    series: "Royale Luxury / Apcolite",
    rate: "₹18–₹34 / sq.ft",
    badge: "Most chosen",
    highlight: "Teflon stain-guard & 2,200+ shades",
  },
  {
    name: "Berger Paints",
    series: "Silk Glamor / Easy Clean",
    rate: "₹16–₹30 / sq.ft",
    badge: "Washable",
    highlight: "Smooth sheen & easy stain wipe-off",
  },
  {
    name: "Dulux",
    series: "Velvet Touch / Weathershield",
    rate: "₹19–₹35 / sq.ft",
    badge: "Low odor",
    highlight: "Soft matte finish & minimal smell",
  },
  {
    name: "Nerolac",
    series: "Impressions HD / Beauty",
    rate: "₹15–₹28 / sq.ft",
    badge: "Great value",
    highlight: "Strong coverage & bright tones",
  },
];

const VERIFIED_PROS = [
  {
    name: "Sri Sai Brushworks",
    specialty: "Interior & Texture Painting",
    rating: "4.9",
    jobs: "340+ homes painted",
    badge: "Verified crew",
  },
  {
    name: "Deccan Waterproofing & Coats",
    specialty: "Damp Care & Exterior Walls",
    rating: "4.8",
    jobs: "215+ homes painted",
    badge: "Waterproofing pro",
  },
  {
    name: "UrbanHue Painters",
    specialty: "Occupied Home Masking",
    rating: "4.9",
    jobs: "490+ homes painted",
    badge: "Top rated",
  },
];

const CUSTOMER_STORIES = [
  {
    name: "Karthik Reddy",
    area: "Jubilee Hills, Hyderabad",
    work: "Furnished 3 BHK • Asian Paints Royale",
    quote:
      "They taped every switchboard and wrapped our sofa set before opening a single tin. Finished in 5 days without leaving paint spots on the tiles.",
  },
  {
    name: "Priya & Rohan Deshmukh",
    area: "Baner, Pune",
    work: "2 BHK + Terrace Waterproofing",
    quote:
      "The laser measurement matched our final bill to the rupee. Having one supervisor check in every morning made the whole week stress-free.",
  },
  {
    name: "Meenakshi Sundaram",
    area: "Adyar, Chennai",
    work: "Single Bedroom + Wood Polish",
    quote:
      "Booked a 1-day room refresh for my parents' bedroom. Low-odor paint meant they could sleep in the same room that night.",
  },
];

const ROLE_META: Record<Role, { title: string; badge: string; desc: string }> = {
  customer: {
    title: "Sign in to Repaint",
    badge: "Homeowner",
    desc: "Verify your mobile number to confirm your visit slot and track your quote.",
  },
  painter: {
    title: "Painter Partner Login",
    badge: "Painter",
    desc: "View assigned jobs, daily checklists, and payouts.",
  },
  contractor: {
    title: "Contractor Hub Login",
    badge: "Contractor",
    desc: "Manage crew schedules, site visits, and milestones.",
  },
  vendor: {
    title: "Paint Dealer Login",
    badge: "Vendor",
    desc: "Manage verified paint and putty deliveries.",
  },
};

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activePackageTab, setActivePackageTab] = useState<PackageCategory>("all");
  const [cartIds, setCartIds] = useState<string[]>(["pkg-consult"]);
  const [expandedPkgId, setExpandedPkgId] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState(PAINT_BRANDS[0].name);

  // Modals & Popovers
  const [showCityModal, setShowCityModal] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const [detectingGps, setDetectingGps] = useState(false);
  const [activeCategoryModal, setActiveCategoryModal] = useState<
    (typeof SERVICE_CATEGORIES)[number] | null
  >(null);
  const [showEstimatorModal, setShowEstimatorModal] = useState(false);
  const [showAppsMenu, setShowAppsMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeRoleModal, setActiveRoleModal] = useState<Role | null>(null);

  // Auth / OTP state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phoneInput, setPhoneInput] = useState("9951309513");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const appsMenuRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const packagesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (appsMenuRef.current && !appsMenuRef.current.contains(e.target as Node)) {
        setShowAppsMenu(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredCities = CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(citySearch.toLowerCase()) ||
      c.area.toLowerCase().includes(citySearch.toLowerCase())
  );

  const filteredPackages = PAINTING_PACKAGES.filter((pkg) => {
    const matchesTab = activePackageTab === "all" || pkg.category === activePackageTab;
    const matchesSearch =
      !searchQuery.trim() ||
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.bullets.some((b) => b.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const cartPackages = PAINTING_PACKAGES.filter((p) => cartIds.includes(p.id));
  const cartSubtotal = cartPackages.reduce((sum, p) => sum + p.price, 0);
  const discount = cartSubtotal >= 15000 ? 1000 : 0;
  const cartTotal = Math.max(0, cartSubtotal - discount);

  const toggleCartPackage = (id: string) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setBookingConfirmed(false);
  };

  const handleDetectGps = () => {
    setDetectingGps(true);
    setTimeout(() => {
      setDetectingGps(false);
      setSelectedCity(CITIES[0]);
      setShowCityModal(false);
    }, 650);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    packagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.trim().length >= 10) {
      setOtpSent(true);
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setActiveRoleModal(null);
    setOtpSent(false);
    setOtpInput("");
    if (cartIds.length > 0) {
      setBookingConfirmed(true);
    }
  };

  const handleProceedCheckout = () => {
    if (!isLoggedIn) {
      setActiveRoleModal("customer");
    } else {
      setBookingConfirmed(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFB] text-slate-900 flex flex-col antialiased">
      {/* 2-Row Sticky Navbar (Flipkart-inspired layout: Brand + Location on top; Search + Menu/Account below) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Row 1: Brand on Left, Location Picker on Right */}
          <div className="h-12 flex items-center justify-between gap-4 border-b border-slate-100">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#0F766E] flex items-center justify-center shadow-xs">
                <Paintbrush className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold tracking-tight text-slate-900">
                  Repaint
                </span>
                <span className="hidden sm:inline text-xs font-medium text-teal-700">
                  Home Painting
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setShowCityModal(true)}
              className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-700 hover:text-[#0F766E] transition-colors py-1"
            >
              <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span className="font-bold text-slate-900">{selectedCity.name}</span>
              <span className="hidden md:inline text-slate-500 truncate max-w-[180px]">
                • {selectedCity.area}
              </span>
              <span className="text-[#0F766E] font-semibold inline-flex items-center">
                Change <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          {/* Row 2: Search Bar on Left/Center, 3-Line Menu & Account on Right */}
          <div className="py-2.5 flex items-center gap-3">
            <form
              onSubmit={handleSearchSubmit}
              className="flex-1 flex items-center gap-2 bg-[#F8FAFB] focus-within:bg-white border border-teal-500/60 focus-within:border-[#0F766E] rounded-xl px-3 py-1.5 transition-colors"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try 2 BHK painting, damp repair, or single room..."
                className="w-full py-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-xs sm:text-sm transition-colors shrink-0"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-2 shrink-0">
            {/* 3 Horizontal Lines Menu Icon -> Internal Navigation Interface */}
            <div className="relative" ref={appsMenuRef}>
              <button
                onClick={() => setShowAppsMenu((prev) => !prev)}
                className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                  showAppsMenu
                    ? "bg-[#0F766E] border-[#0F766E] text-white"
                    : "bg-white hover:bg-teal-50/70 border-slate-200 text-slate-700"
                }`}
                aria-label="Open menu"
                title="Menu"
              >
                <Menu className="w-5 h-5" strokeWidth={2} />
              </button>

              {showAppsMenu && (
                <div className="absolute right-0 mt-2.5 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-[#F0FDFA]">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-800">
                        Explore Repaint
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        Services &amp; Tools
                      </p>
                    </div>
                    <button
                      onClick={() => setShowAppsMenu(false)}
                      className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-white"
                      aria-label="Close menu"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-2.5 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setShowAppsMenu(false);
                        packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-left p-3 rounded-xl hover:bg-teal-50/70 border border-transparent hover:border-teal-200 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 group-hover:bg-[#0F766E] group-hover:text-white flex items-center justify-center transition-colors">
                        <Package className="w-4 h-4" />
                      </div>
                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        Packages
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        1–3 BHK &amp; room plans
                      </p>
                    </button>

                    <button
                      onClick={() => {
                        setShowAppsMenu(false);
                        setShowEstimatorModal(true);
                      }}
                      className="text-left p-3 rounded-xl hover:bg-teal-50/70 border border-transparent hover:border-teal-200 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 group-hover:bg-[#0F766E] group-hover:text-white flex items-center justify-center transition-colors">
                        <Calculator className="w-4 h-4" />
                      </div>
                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        Cost Estimator
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Calculate sq.ft. cost
                      </p>
                    </button>

                    <a
                      href="#safety-guide"
                      onClick={() => setShowAppsMenu(false)}
                      className="text-left p-3 rounded-xl hover:bg-teal-50/70 border border-transparent hover:border-teal-200 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 group-hover:bg-[#0F766E] group-hover:text-white flex items-center justify-center transition-colors">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        Safety Guide
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        How we protect homes
                      </p>
                    </a>

                    <a
                      href="#paint-brands"
                      onClick={() => setShowAppsMenu(false)}
                      className="text-left p-3 rounded-xl hover:bg-teal-50/70 border border-transparent hover:border-teal-200 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 group-hover:bg-[#0F766E] group-hover:text-white flex items-center justify-center transition-colors">
                        <Palette className="w-4 h-4" />
                      </div>
                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        Paint Brands
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Asian Paints, Berger, Dulux
                      </p>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown (includes Cart above Orders) */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileMenu((prev) => !prev)}
                className="w-10 h-10 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm flex items-center justify-center transition-colors shadow-sm"
                aria-label="Account menu"
              >
                {isLoggedIn ? "C" : <User className="w-4 h-4" />}
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2.5 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-[11px] font-semibold text-teal-700 uppercase tracking-wider">
                      {isLoggedIn ? "Signed In" : "Guest"}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {isLoggedIn ? `+91 ${phoneInput}` : "Sign in to manage bookings"}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-teal-50/70 flex items-center justify-between"
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingCart className="w-4 h-4 text-teal-700" /> Cart
                    </span>
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#0F766E] text-white text-xs font-bold">
                      {cartIds.length}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-teal-50/70 flex items-center gap-3"
                  >
                    <Receipt className="w-4 h-4 text-teal-700" /> My Packages &amp; Orders
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setShowEstimatorModal(true);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-teal-50/70 flex items-center gap-3"
                  >
                    <Calculator className="w-4 h-4 text-teal-700" /> Paint Cost Estimator
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setActiveRoleModal("customer");
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-teal-50/70 flex items-center gap-3"
                  >
                    <Wallet className="w-4 h-4 text-teal-700" />{" "}
                    {isLoggedIn ? "Wallet & Credits" : "Login / Sign Up"}
                  </button>
                  {isLoggedIn && (
                    <button
                      onClick={() => {
                        setIsLoggedIn(false);
                        setBookingConfirmed(false);
                        setShowProfileMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-3 border-t border-slate-100 mt-1"
                    >
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
      </header>

      {/* Calm, Humanized Hero Section */}
      <section className="bg-gradient-to-b from-[#EAF7F5] to-[#F8FAFB] border-b border-slate-200/70 pt-10 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm font-semibold text-teal-800 mb-3">
            Serving homes across {selectedCity.name} • Fixed written quotes
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-2xl mx-auto leading-[1.15]">
            Fresh paint, zero mess —{" "}
            <span className="text-[#0F766E]">trusted painters</span> for your home
          </h1>
          <p className="mt-3.5 text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            We cover your furniture, measure rooms accurately with laser tools, and use
            sealed paint tins opened right in front of you.
          </p>

          {/* 8-Card Category Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryModal(cat)}
                className="group bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-teal-400 rounded-2xl p-3.5 flex flex-col items-center justify-center gap-2 transition-all shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
                  <ServiceCategoryIcon id={cat.id} />
                </div>
                <span className="text-xs font-semibold text-slate-800 leading-snug text-center">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          {/* 3-Card Practical Value Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="rounded-2xl bg-[#0F4C5C] p-5 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-teal-200">Full Home Savings</p>
                <h3 className="font-bold text-base mt-0.5">₹1,000 off orders ₹15k+</h3>
                <p className="text-xs text-teal-100/90 mt-1">
                  Applied automatically in your cart
                </p>
              </div>
              <button
                onClick={() => {
                  setActivePackageTab("furnished");
                  packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                }}
                className="shrink-0 px-3.5 py-2 rounded-xl bg-white text-slate-900 font-semibold text-xs hover:bg-teal-50 transition-colors"
              >
                See Plans
              </button>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-teal-700">Before You Decide</p>
                <h3 className="font-bold text-base text-slate-900 mt-0.5">
                  Free Home Inspection
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Laser sq.ft. check &amp; damp audit
                </p>
              </div>
              <button
                onClick={() => {
                  if (!cartIds.includes("pkg-consult")) toggleCartPackage("pkg-consult");
                  packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                }}
                className="shrink-0 px-3.5 py-2 rounded-xl bg-[#0F766E] text-white font-semibold text-xs hover:bg-[#115E59] transition-colors"
              >
                Book Visit
              </button>
            </div>

            <div className="rounded-2xl bg-[#115E59] p-5 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-teal-200">Plan Your Budget</p>
                <h3 className="font-bold text-base mt-0.5">Quick Cost Calculator</h3>
                <p className="text-xs text-teal-100/90 mt-1">
                  Compare paint brands by room size
                </p>
              </div>
              <button
                onClick={() => setShowEstimatorModal(true)}
                className="shrink-0 px-3.5 py-2 rounded-xl bg-white text-slate-900 font-semibold text-xs hover:bg-teal-50 transition-colors"
              >
                Estimate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How Repaint Works — Simple 3-Step Human Guide */}
      <section id="safety-guide" className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-8">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Our Safety &amp; Quality Promise
                </h2>
                <p className="text-xs text-slate-600">
                  Background-checked crews, sealed paint buckets, and pay only after milestone checks.
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100 self-start md:self-auto">
              1-Year Peeling Warranty Included
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs sm:text-sm">
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-[#0F766E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <p className="font-semibold text-slate-900">Visit &amp; Fixed Quote</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  We measure walls with a laser tool and lock your price in writing.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-[#0F766E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <div>
                <p className="font-semibold text-slate-900">Masking &amp; Clean Painting</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Furniture, floors, and switches are covered before sanding or priming.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-[#0F766E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <div>
                <p className="font-semibold text-slate-900">Walkthrough &amp; Handover</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  You inspect every wall in daylight before signing off the job.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Packages + Sticky Cart */}
      <section
        ref={packagesRef}
        className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10"
      >
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column */}
          <div className="flex-1 min-w-0 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Painting Packages in {selectedCity.name}
                </h2>
                <div className="flex items-center gap-2.5 mt-1 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 4.8
                  </span>
                  <span>from 1,240+ homeowners</span>
                  <span>•</span>
                  <button
                    onClick={() => setShowCityModal(true)}
                    className="text-[#0F766E] font-semibold hover:underline"
                  >
                    Switch city
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {(
                [
                  { id: "all", label: "All Packages" },
                  { id: "consultation", label: "Free Visit" },
                  { id: "unfurnished", label: "Unfurnished Home" },
                  { id: "furnished", label: "Furnished Home" },
                  { id: "rooms", label: "By Rooms" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePackageTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
                    activePackageTab === tab.id
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-teal-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Package Cards */}
            <div className="space-y-4">
              {filteredPackages.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                  <p className="text-slate-700 font-semibold">
                    No packages matched &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActivePackageTab("all");
                    }}
                    className="mt-3 text-sm font-semibold text-[#0F766E] hover:underline"
                  >
                    Show all packages
                  </button>
                </div>
              ) : (
                filteredPackages.map((pkg) => {
                  const inCart = cartIds.includes(pkg.id);
                  const isExpanded = expandedPkgId === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      className={`bg-white rounded-2xl border p-5 transition-all ${
                        inCart
                          ? "border-[#0F766E] ring-1 ring-teal-700/15"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base sm:text-lg font-bold text-slate-900">
                              {pkg.title}
                            </h3>
                            {pkg.popular && (
                              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {pkg.subtitle}
                          </p>

                          <ul className="mt-3.5 space-y-1.5">
                            {pkg.bullets.map((b, i) => (
                              <li
                                key={i}
                                className="text-xs sm:text-sm text-slate-700 flex items-start gap-2"
                              >
                                <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>

                          {isExpanded && (
                            <p className="mt-3 text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
                              {pkg.details}
                            </p>
                          )}

                          <button
                            onClick={() =>
                              setExpandedPkgId(isExpanded ? null : pkg.id)
                            }
                            className="mt-3 text-xs font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1"
                          >
                            {isExpanded ? "Hide details" : "View full inclusions"}
                            <ChevronRight
                              className={`w-3.5 h-3.5 transition-transform ${
                                isExpanded ? "rotate-90" : ""
                              }`}
                            />
                          </button>
                        </div>

                        <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                          <div>
                            <p className="text-xs text-slate-500">Starts at</p>
                            <p className="text-xl font-extrabold text-slate-900">
                              {pkg.priceLabel}
                            </p>
                          </div>

                          <button
                            onClick={() => toggleCartPackage(pkg.id)}
                            className={`px-5 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
                              inCart
                                ? "bg-teal-50 text-teal-900 border border-teal-400 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300"
                                : "bg-[#0F766E] text-white hover:bg-[#115E59]"
                            }`}
                          >
                            {inCart ? (
                              <>
                                <Check className="w-4 h-4" /> Added
                              </>
                            ) : (
                              <>
                                <Plus className="w-4 h-4" /> Add
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="w-full lg:w-[350px] shrink-0 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-[#0F766E] px-5 py-3.5 text-white flex items-center justify-between">
                <div className="flex items-center gap-2 font-semibold text-sm">
                  <ShoppingCart className="w-4 h-4" />
                  Selected Packages
                </div>
                <span className="text-xs bg-white/15 px-2.5 py-0.5 rounded-full font-semibold">
                  {cartPackages.length}
                </span>
              </div>

              <div className="p-5">
                {cartPackages.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-sm font-semibold text-slate-800">
                      Your cart is empty
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Pick a free home visit or a painting package to begin.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {cartPackages.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 leading-snug">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#0F766E] font-bold mt-0.5">
                              {item.priceLabel}
                            </p>
                          </div>
                          <button
                            onClick={() => toggleCartPackage(item.id)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                            aria-label={`Remove ${item.title}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>Subtotal</span>
                        <span>
                          {cartSubtotal === 0
                            ? "Free"
                            : `₹${cartSubtotal.toLocaleString("en-IN")}`}
                        </span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-[#0F766E] font-semibold">
                          <span>Home Savings</span>
                          <span>-₹{discount.toLocaleString("en-IN")}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1">
                        <span>Estimated Total</span>
                        <span>
                          {cartTotal === 0
                            ? "Free"
                            : `₹${cartTotal.toLocaleString("en-IN")}`}
                        </span>
                      </div>
                    </div>

                    {bookingConfirmed ? (
                      <div className="mt-4 rounded-xl bg-teal-50 border border-teal-200 p-3.5 text-teal-900 text-xs">
                        <p className="font-bold flex items-center gap-1.5 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-[#0F766E]" />
                          Slot Request Confirmed
                        </p>
                        <p className="mt-1 text-teal-800">
                          Our {selectedCity.name} team will call{" "}
                          <span className="font-semibold">{phoneInput}</span> shortly to
                          confirm your preferred date.
                        </p>
                      </div>
                    ) : (
                      <button
                        onClick={handleProceedCheckout}
                        className="mt-4 w-full py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm transition-colors"
                      >
                        {isLoggedIn ? "Confirm Booking Slot" : "Continue to Book"}
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Why Repaint Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Why homeowners pick us</h3>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Trained in-house crews:</strong>{" "}
                    Background-verified painters on time every day.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">No surprise add-ons:</strong>{" "}
                    Written quote before any brush touches your wall.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">One point of contact:</strong>{" "}
                    Dedicated supervisor until final cleanup.
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Paint Brands, Local Teams & Real Homeowner Reviews */}
      <section
        id="paint-brands"
        className="bg-white border-t border-slate-200 py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Paint Brands We Work With
                </h2>
                <p className="text-sm text-slate-600">
                  Genuine sealed tins delivered directly from authorized dealers
                </p>
              </div>
              <button
                onClick={() => setShowEstimatorModal(true)}
                className="text-sm font-semibold text-[#0F766E] hover:underline self-start sm:self-auto"
              >
                Compare in Cost Estimator →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PAINT_BRANDS.map((brand) => {
                const active = selectedBrand === brand.name;
                return (
                  <button
                    key={brand.name}
                    onClick={() => setSelectedBrand(brand.name)}
                    className={`text-left rounded-2xl p-5 border transition-all ${
                      active
                        ? "bg-[#0F4C5C] text-white border-[#0F4C5C]"
                        : "bg-[#F8FAFB] text-slate-900 border-slate-200 hover:border-teal-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-base">{brand.name}</span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          active
                            ? "bg-white/15 text-teal-100"
                            : "bg-white text-teal-800 border border-slate-200"
                        }`}
                      >
                        {brand.badge}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1 ${
                        active ? "text-teal-200" : "text-slate-500"
                      }`}
                    >
                      {brand.series}
                    </p>
                    <p className="text-sm font-extrabold mt-3">{brand.rate}</p>
                    <p
                      className={`text-xs mt-1.5 ${
                        active ? "text-teal-100" : "text-slate-600"
                      }`}
                    >
                      {brand.highlight}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
              Recent Homes Painted
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CUSTOMER_STORIES.map((story) => (
                <div
                  key={story.name}
                  className="bg-[#F8FAFB] rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <div className="pt-3 border-t border-slate-200/70">
                    <p className="text-sm font-bold text-slate-900">{story.name}</p>
                    <p className="text-xs text-slate-500">
                      {story.area} • {story.work}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
              Local Crews in {selectedCity.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {VERIFIED_PROS.map((pro) => (
                <div
                  key={pro.name}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-100">
                        {pro.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {pro.rating}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900 mt-3">
                      {pro.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">{pro.specialty}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <span className="text-slate-500">{pro.jobs}</span>
                    <button
                      onClick={() => {
                        if (!cartIds.includes("pkg-consult"))
                          toggleCartPackage("pkg-consult");
                        packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="font-semibold text-[#0F766E] hover:underline"
                    >
                      Request Visit →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="mt-auto bg-[#072A30] text-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5 text-white font-bold text-lg">
              <div className="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center">
                <Paintbrush className="w-4 h-4 text-white" />
              </div>
              Repaint
            </div>
            <p className="mt-3 text-xs text-teal-200/80 leading-relaxed">
              Honest pricing, clean masking, and trained painting crews for Indian homes.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">Services</h4>
            <ul className="space-y-2 text-xs text-teal-200/80">
              <li>
                <button
                  onClick={() => {
                    setActivePackageTab("furnished");
                    packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Furnished Home Painting
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePackageTab("unfurnished");
                    packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Unfurnished Home Painting
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowEstimatorModal(true)}
                  className="hover:text-white"
                >
                  Paint Cost Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveCategoryModal(SERVICE_CATEGORIES[2])}
                  className="hover:text-white"
                >
                  Waterproofing &amp; Damp Care
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">Support</h4>
            <ul className="space-y-2 text-xs text-teal-200/80">
              <li>
                <button
                  onClick={() => setActiveRoleModal("customer")}
                  className="hover:text-white"
                >
                  Customer Sign In
                </button>
              </li>
              <li>
                <a href="#safety-guide" className="hover:text-white">
                  Safety &amp; Warranty
                </a>
              </li>
              <li>
                <button
                  onClick={() => setActiveRoleModal("painter")}
                  className="hover:text-white"
                >
                  Crew Portal
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">Cities We Serve</h4>
            <div className="flex flex-wrap gap-1.5">
              {CITIES.map((city) => (
                <button
                  key={city.name}
                  onClick={() => {
                    setSelectedCity(city);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#0F766E] text-teal-100 transition-colors"
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-teal-300/70">
          © {new Date().getFullYear()} Repaint Home Services.
        </div>
      </footer>

      {/* Sub-Service Category Modal */}
      {activeCategoryModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#0F766E] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                  <ServiceCategoryIcon id={activeCategoryModal.id} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{activeCategoryModal.label}</h3>
                  <p className="text-xs text-teal-100">
                    Available in {selectedCity.name}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveCategoryModal(null)}
                className="p-1.5 rounded-full hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3">
              {activeCategoryModal.subServices.map((sub) => (
                <button
                  key={sub.name}
                  onClick={() => {
                    setSearchQuery(sub.name.split(" ")[0]);
                    setActiveCategoryModal(null);
                    packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full text-left p-4 rounded-2xl border border-slate-200 hover:border-teal-400 hover:bg-teal-50/40 transition-all flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">
                        {sub.name}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                        {sub.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{sub.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#0F766E] shrink-0" />
                </button>
              ))}

              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => {
                    setActiveCategoryModal(null);
                    setShowEstimatorModal(true);
                  }}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-800 font-semibold text-xs hover:bg-slate-50"
                >
                  Calculate Cost
                </button>
                <button
                  onClick={() => {
                    setActiveCategoryModal(null);
                    packagesRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#0F766E] text-white font-semibold text-xs hover:bg-[#115E59]"
                >
                  View Packages
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* City Picker Modal */}
      {showCityModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Select Your City</h3>
              <button
                onClick={() => setShowCityModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                placeholder="Search city or locality..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0F766E]"
              />
              <button
                onClick={handleDetectGps}
                disabled={detectingGps}
                className="px-4 py-2.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold flex items-center gap-1.5 hover:bg-teal-100"
              >
                <Navigation className="w-3.5 h-3.5" />
                {detectingGps ? "Detecting..." : "Use GPS"}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto">
              {filteredCities.map((city) => {
                const selected = selectedCity.name === city.name;
                return (
                  <button
                    key={city.name}
                    onClick={() => {
                      setSelectedCity(city);
                      setShowCityModal(false);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selected
                        ? "bg-teal-50 border-[#0F766E] text-teal-900"
                        : "bg-white border-slate-200 hover:border-teal-300"
                    }`}
                  >
                    <div className="text-lg">{city.icon}</div>
                    <p className="text-sm font-bold mt-1">{city.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{city.area}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* OTP Login Modal */}
      {activeRoleModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-100">
                {ROLE_META[activeRoleModal].badge}
              </span>
              <button
                onClick={() => {
                  setActiveRoleModal(null);
                  setOtpSent(false);
                }}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              {ROLE_META[activeRoleModal].title}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {ROLE_META[activeRoleModal].desc}
            </p>

            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Mobile Number
                  </label>
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden focus-within:border-[#0F766E]">
                    <span className="px-3.5 py-2.5 bg-slate-50 text-sm font-semibold text-slate-600 border-r border-slate-200">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="flex-1 px-3.5 py-2.5 text-sm focus:outline-none"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm transition-colors"
                >
                  Send OTP
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Enter 4-digit OTP sent to +91 {phoneInput}
                  </label>
                  <input
                    type="text"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    placeholder="e.g. 1234"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm tracking-widest focus:outline-none focus:border-[#0F766E]"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm transition-colors"
                >
                  Verify &amp; Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Paint Cost Estimator Modal */}
      {showEstimatorModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#0F766E] text-white flex items-center justify-center">
                  <Calculator className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-lg text-slate-900">
                  Paint Cost Estimator
                </h3>
              </div>
              <button
                onClick={() => setShowEstimatorModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="p-6">
              <PaintEstimator />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
