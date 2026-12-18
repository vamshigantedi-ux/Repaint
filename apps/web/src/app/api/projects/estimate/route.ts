// API route: POST /api/projects/estimate
// Computes paint cost and area estimation based on project input
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  constructionType: z.enum(["COMMERCIAL", "NON_COMMERCIAL"]),
  surface:          z.enum(["INTERIOR", "EXTERIOR", "BOTH"]),
  rooms:            z.number().min(1),
  lengthFt:         z.number().min(1),
  widthFt:          z.number().min(1),
  heightFt:         z.number().min(6).default(10),
  coats:            z.number().min(1).max(5).default(2),
  includePrimer:    z.boolean().default(true),
});

const COVERAGE  = 120;  // sq ft per litre (1 coat)
const LABOUR    = 12;   // ₹/sq ft
const PAINT     = 220;  // ₹/litre
const PRIMER    = 150;  // ₹/litre
const PRIMER_COV = 150; // sq ft per litre

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const d = parsed.data;

  // Wall area calculation
  let wallArea = 2 * (d.lengthFt + d.widthFt) * d.heightFt * d.rooms;
  if (d.surface === "INTERIOR" || d.surface === "BOTH") {
    wallArea += d.lengthFt * d.widthFt * d.rooms; // ceiling
  }

  const paintLitres  = (wallArea * d.coats) / COVERAGE;
  const primerLitres = d.includePrimer ? wallArea / PRIMER_COV : 0;
  const paintCost    = paintLitres * PAINT + primerLitres * PRIMER;
  const labourCost   = wallArea * LABOUR;
  const multiplier   = d.constructionType === "COMMERCIAL" ? 1.2 : 1;
  const totalCost    = (paintCost + labourCost) * multiplier;

  return NextResponse.json({
    totalAreaSqFt:       Math.round(wallArea),
    paintLitresRequired: Math.ceil(paintLitres),
    primerLitresRequired: Math.ceil(primerLitres),
    estimatedPaintCost:  Math.round(paintCost),
    estimatedLabourCost: Math.round(labourCost),
    estimatedTotalCost:  Math.round(totalCost),
    breakdown: {
      commercialMarkup: d.constructionType === "COMMERCIAL" ? "20%" : "0%",
      ratePerSqFt:      `₹${LABOUR}/sq ft (labour)`,
      paintRate:        `₹${PAINT}/litre`,
    },
  });
}
