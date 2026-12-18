// API route: GET /api/providers/nearby
// Returns painters, contractors, vendors within radiusKm of given lat/lng
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat      = parseFloat(searchParams.get("lat") ?? "0");
  const lng      = parseFloat(searchParams.get("lng") ?? "0");
  const radiusKm = parseFloat(searchParams.get("radius") ?? "25");
  const type     = searchParams.get("type"); // PAINTER | CONTRACTOR | VENDOR | null = all

  if (!lat || !lng) {
    return NextResponse.json({ error: "lat and lng are required" }, { status: 400 });
  }

  // Haversine approximation: 1 degree latitude ≈ 111km
  const latDelta = radiusKm / 111;
  const lngDelta = radiusKm / (111 * Math.cos((lat * Math.PI) / 180));

  const locationFilter = {
    lat: { gte: lat - latDelta, lte: lat + latDelta },
    lng: { gte: lng - lngDelta, lte: lng + lngDelta },
  };

  const [painters, contractors, vendors] = await Promise.all([
    (!type || type === "PAINTER")
      ? prisma.painterProfile.findMany({
          where: { location: locationFilter, kycStatus: "VERIFIED", isAvailable: true },
          include: { user: { select: { name: true, avatarUrl: true } }, location: true },
          orderBy: { rating: "desc" },
          take: 50,
        })
      : [],
    (!type || type === "CONTRACTOR")
      ? prisma.contractorProfile.findMany({
          where: { location: locationFilter, kycStatus: "VERIFIED" },
          include: { user: { select: { name: true, avatarUrl: true } }, location: true },
          orderBy: { rating: "desc" },
          take: 50,
        })
      : [],
    (!type || type === "VENDOR")
      ? prisma.vendorProfile.findMany({
          where: { location: locationFilter, kycStatus: "VERIFIED" },
          include: { user: { select: { name: true } }, location: true },
          orderBy: { rating: "desc" },
          take: 50,
        })
      : [],
  ]);

  return NextResponse.json({ painters, contractors, vendors });
}
