// API route: POST /api/kyc/upload
// Handles KYC document uploads and creates pending verification record
import { NextRequest, NextResponse } from "next/server";
import { getServerSession }          from "next-auth";
import { authOptions }               from "@/lib/auth";
import { prisma }                    from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData  = await req.formData();
  const docType   = formData.get("docType")   as string;
  const docNumber = formData.get("docNumber") as string;
  const file      = formData.get("file")      as File | null;

  if (!docType || !docNumber || !file) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const userId = (session.user as any).id as string;

  // TODO: upload file to cloud storage (e.g. AWS S3 / Cloudflare R2)
  // const fileUrl = await uploadToStorage(file);
  const fileUrl = `/uploads/kyc/${userId}/${docType}_${Date.now()}`;

  const doc = await prisma.kYCDocument.create({
    data: {
      userId,
      docType:   docType as any,
      docNumber,
      fileUrl,
      status:    "PENDING",
    },
  });

  // Notify admin (email/webhook) — implement with Resend / SendGrid
  // await notifyAdmin({ userId: session.user.id, docType });

  return NextResponse.json({ success: true, doc });
}

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as any).id as string;
  const docs = await prisma.kYCDocument.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ docs });
}
