"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// KYC document types per role
const DOC_TYPES = {
  PAINTER: ["AADHAR", "PAN"] as const,
  CONTRACTOR: ["AADHAR", "PAN", "GSTIN", "TRADE_LICENSE", "INSURANCE"] as const,
  VENDOR: ["AADHAR", "PAN", "GSTIN", "TRADE_LICENSE"] as const,
};

type UserRole = keyof typeof DOC_TYPES;

const schema = z.object({
  docType:   z.string().min(1),
  docNumber: z.string().min(4, "Invalid document number"),
  file:      z.any().refine((f) => f?.length > 0, "Please upload a document"),
});

type FormData = z.infer<typeof schema>;

interface KYCUploaderProps {
  role: UserRole;
  onSubmit: (data: { docType: string; docNumber: string; file: File }) => Promise<void>;
  existingDocs?: { docType: string; status: string }[];
}

const STATUS_BADGES: Record<string, { label: string; color: string }> = {
  PENDING:      { label: "Pending",      color: "bg-yellow-100 text-yellow-800" },
  UNDER_REVIEW: { label: "Under Review", color: "bg-blue-100 text-blue-800" },
  VERIFIED:     { label: "Verified ✓",   color: "bg-green-100 text-green-800" },
  REJECTED:     { label: "Rejected ✗",   color: "bg-red-100 text-red-800" },
};

const DOC_LABELS: Record<string, string> = {
  AADHAR:        "Aadhaar Card",
  PAN:           "PAN Card",
  GSTIN:         "GST Certificate",
  TRADE_LICENSE: "Trade License",
  INSURANCE:     "Liability Insurance",
  OTHER:         "Other Document",
};

export function KYCUploader({ role, onSubmit, existingDocs = [] }: KYCUploaderProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted]       = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const docTypes = DOC_TYPES[role];

  const handleFormSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        docType:   data.docType,
        docNumber: data.docNumber,
        file:      data.file[0] as File,
      });
      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const requiredTypes = docTypes.map((t) => t as string);
  const verifiedTypes = existingDocs
    .filter((d) => d.status === "VERIFIED")
    .map((d) => d.docType);
  const allVerified = requiredTypes.every((t) => verifiedTypes.includes(t));

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">📋 KYC Verification</h2>
        <p className="text-sm text-gray-500 mt-1">
          Upload your documents to get verified and start receiving projects.
        </p>
      </div>

      {/* Existing docs status */}
      {existingDocs.length > 0 && (
        <div className="p-6 border-b border-gray-100 space-y-3">
          <h3 className="text-sm font-semibold text-gray-700">Uploaded Documents</h3>
          {existingDocs.map((doc) => {
            const badge = STATUS_BADGES[doc.status] ?? STATUS_BADGES.PENDING;
            return (
              <div
                key={doc.docType}
                className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-2"
              >
                <span className="text-sm text-gray-700">{DOC_LABELS[doc.docType]}</span>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${badge.color}`}>
                  {badge.label}
                </span>
              </div>
            );
          })}
          {allVerified && (
            <div className="flex items-center gap-2 bg-green-50 text-green-700 rounded-lg px-4 py-3 text-sm font-medium">
              ✅ All documents verified! Your profile is live.
            </div>
          )}
        </div>
      )}

      {/* Upload form */}
      <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Document Type <span className="text-red-500">*</span>
          </label>
          <select
            {...register("docType")}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          >
            <option value="">Select document type</option>
            {docTypes.map((t) => (
              <option key={t} value={t}>
                {DOC_LABELS[t]}
              </option>
            ))}
          </select>
          {errors.docType && (
            <p className="text-red-500 text-xs mt-1">{errors.docType.message as string}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Document Number <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("docNumber")}
            placeholder="Enter document number"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          {errors.docNumber && (
            <p className="text-red-500 text-xs mt-1">{errors.docNumber.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Document <span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            {...register("file")}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-brand-500 file:text-white file:text-xs hover:file:bg-brand-600 cursor-pointer"
          />
          <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG up to 5 MB</p>
          {errors.file && (
            <p className="text-red-500 text-xs mt-1">{errors.file.message as string}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
        >
          {isSubmitting ? "Uploading…" : submitted ? "✓ Submitted!" : "Submit for Verification"}
        </button>

        <p className="text-xs text-gray-400 text-center">
          Documents are reviewed within 24–48 hours. You will be notified by email/SMS.
        </p>
      </form>
    </div>
  );
}
