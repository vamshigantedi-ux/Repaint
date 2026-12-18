"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { ProjectEstimation, ConstructionType, PaintSurface } from "@/types";

// ── Validation Schema ─────────────────────────────────────────────────────────
const schema = z.object({
  constructionType: z.enum(["COMMERCIAL", "NON_COMMERCIAL"]),
  surface:          z.enum(["INTERIOR", "EXTERIOR", "BOTH"]),
  rooms:            z.number().min(1).max(100),
  lengthFt:         z.number().min(1).max(5000),
  widthFt:          z.number().min(1).max(5000),
  heightFt:         z.number().min(6).max(50).default(10),
  coats:            z.number().min(1).max(5).default(2),
  includePrimer:    z.boolean().default(true),
});

type FormData = z.infer<typeof schema>;

// ── Paint coverage constants (industry standard) ───────────────────────────────
const COVERAGE_SQ_FT_PER_LITRE = 120;  // 1 litre covers ~120 sq ft (1 coat)
const LABOUR_COST_PER_SQ_FT    = 12;   // ₹12/sq ft (India avg)
const PAINT_COST_PER_LITRE     = 220;  // ₹220/litre (mid-range)
const PRIMER_COST_PER_LITRE    = 150;  // ₹150/litre
const PRIMER_COVERAGE          = 150;  // sq ft per litre

function computeEstimation(data: FormData): ProjectEstimation {
  // Wall area: 2(L+W)*H  (ceiling area added for INTERIOR)
  let wallArea = 2 * (data.lengthFt + data.widthFt) * data.heightFt * data.rooms;
  if (data.surface === "INTERIOR" || data.surface === "BOTH") {
    wallArea += data.lengthFt * data.widthFt * data.rooms; // ceiling
  }

  const totalAreaSqFt     = wallArea;
  const paintLitres       = (totalAreaSqFt * data.coats) / COVERAGE_SQ_FT_PER_LITRE;
  const primerLitres      = data.includePrimer ? totalAreaSqFt / PRIMER_COVERAGE : 0;

  const estimatedPaintCost  = paintLitres * PAINT_COST_PER_LITRE;
  const estimatedPrimerCost = primerLitres * PRIMER_COST_PER_LITRE;
  const estimatedLabourCost = totalAreaSqFt * LABOUR_COST_PER_SQ_FT;

  // Commercial markup 20%
  const commercialMultiplier = data.constructionType === "COMMERCIAL" ? 1.2 : 1;

  const estimatedTotalCost =
    (estimatedPaintCost + estimatedPrimerCost + estimatedLabourCost) * commercialMultiplier;

  return {
    constructionType:    data.constructionType,
    surface:             data.surface,
    lengthFt:            data.lengthFt,
    widthFt:             data.widthFt,
    heightFt:            data.heightFt,
    rooms:               data.rooms,
    coats:               data.coats,
    includePrimer:       data.includePrimer,
    totalAreaSqFt:       Math.round(totalAreaSqFt),
    paintLitresRequired: Math.ceil(paintLitres),
    estimatedPaintCost:  Math.round(estimatedPaintCost + estimatedPrimerCost),
    estimatedLabourCost: Math.round(estimatedLabourCost),
    estimatedTotalCost:  Math.round(estimatedTotalCost),
  };
}

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// ─────────────────────────────────────────────────────────────────────────────

export function PaintEstimator({
  onEstimate,
}: {
  onEstimate?: (est: ProjectEstimation) => void;
}) {
  const [estimation, setEstimation] = useState<ProjectEstimation | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      constructionType: "NON_COMMERCIAL",
      surface: "INTERIOR",
      rooms: 1,
      lengthFt: 15,
      widthFt: 12,
      heightFt: 10,
      coats: 2,
      includePrimer: true,
    },
  });

  const onSubmit = (data: FormData) => {
    const est = computeEstimation(data);
    setEstimation(est);
    onEstimate?.(est);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 p-6 text-white">
        <h2 className="text-2xl font-bold">🎨 Paint Cost Estimator</h2>
        <p className="text-brand-100 mt-1 text-sm">
          Get an instant estimate for your painting project
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
        {/* Row 1: Construction type + Surface */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Construction Type
            </label>
            <select
              {...register("constructionType")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="NON_COMMERCIAL">🏠 Residential / Non-Commercial</option>
              <option value="COMMERCIAL">🏢 Commercial</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Surface Area
            </label>
            <select
              {...register("surface")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="INTERIOR">🏠 Interior (Walls + Ceiling)</option>
              <option value="EXTERIOR">🏗️ Exterior (Outside walls)</option>
              <option value="BOTH">🔄 Both Interior + Exterior</option>
            </select>
          </div>
        </div>

        {/* Row 2: Dimensions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Room / Area Dimensions (feet)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Length (ft)", key: "lengthFt", placeholder: "15" },
              { label: "Width (ft)",  key: "widthFt",  placeholder: "12" },
              { label: "Height (ft)", key: "heightFt", placeholder: "10" },
              { label: "No. of Rooms", key: "rooms",   placeholder: "1"  },
            ].map(({ label, key, placeholder }) => (
              <div key={key}>
                <label className="block text-xs text-gray-500 mb-1">{label}</label>
                <input
                  type="number"
                  {...register(key as keyof FormData, { valueAsNumber: true })}
                  placeholder={placeholder}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
                {errors[key as keyof FormData] && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors[key as keyof FormData]?.message as string}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: Coats + Primer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Coats
            </label>
            <select
              {...register("coats", { valueAsNumber: true })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value={1}>1 coat (touch-up)</option>
              <option value={2}>2 coats (standard)</option>
              <option value={3}>3 coats (premium)</option>
            </select>
          </div>
          <div className="flex items-center gap-3 mt-6">
            <input
              type="checkbox"
              id="includePrimer"
              {...register("includePrimer")}
              className="w-4 h-4 accent-brand-500 cursor-pointer"
            />
            <label htmlFor="includePrimer" className="text-sm text-gray-700 cursor-pointer">
              Include Primer coat
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
        >
          Calculate Estimate →
        </button>
      </form>

      {/* Estimation Result */}
      {estimation && (
        <div className="border-t border-gray-100 p-6 bg-gradient-to-br from-orange-50 to-white animate-fade-in">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">📊 Your Estimation</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Total Area",    value: `${estimation.totalAreaSqFt.toLocaleString()} sq ft` },
              { label: "Paint Required", value: `${estimation.paintLitresRequired} L` },
              { label: "Paint Cost",    value: formatINR(estimation.estimatedPaintCost) },
              { label: "Labour Cost",   value: formatINR(estimation.estimatedLabourCost) },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white rounded-xl p-3 shadow-sm text-center">
                <div className="text-xs text-gray-500 mb-1">{label}</div>
                <div className="font-bold text-gray-800">{value}</div>
              </div>
            ))}
          </div>
          <div className="bg-brand-500 text-white rounded-xl p-4 text-center">
            <div className="text-sm opacity-80">Estimated Total Cost</div>
            <div className="text-3xl font-bold mt-1">
              {formatINR(estimation.estimatedTotalCost)}
            </div>
            <div className="text-xs opacity-70 mt-1">
              * Market estimate. Actual cost may vary by location and paint brand.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
