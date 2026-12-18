"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { KYCUploader } from "@/components/kyc/KYCUploader";
import { useState } from "react";

const schema = z.object({
  name:          z.string().min(2),
  email:         z.string().email(),
  phone:         z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number"),
  password:      z.string().min(8),
  experience:    z.number().min(0).max(60),
  specializations: z.array(z.string()).min(1, "Select at least one specialization"),
  dailyRate:     z.number().min(100),
  address:       z.string().min(10),
  city:          z.string().min(2),
  pincode:       z.string().length(6),
  bio:           z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const SPECIALIZATIONS = [
  "Interior Walls", "Exterior Walls", "Texture Painting", "Wall Art / Murals",
  "Waterproofing", "Wood Polish", "Metal Painting", "Epoxy Flooring",
  "POP Work", "Putty Application",
];

export default function RegisterPainterPage() {
  const [step, setStep]       = useState<1 | 2>(1);
  const [registered, setReg]  = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } =
    useForm<FormData>({
      resolver: zodResolver(schema),
      defaultValues: { specializations: [], experience: 2, dailyRate: 800 },
    });

  const selectedSpecs = watch("specializations") ?? [];

  const toggleSpec = (spec: string) => {
    const current = selectedSpecs;
    setValue(
      "specializations",
      current.includes(spec) ? current.filter((s) => s !== spec) : [...current, spec],
    );
  };

  const onSubmit = async (data: FormData) => {
    // POST /api/register/painter
    console.log("Register painter:", data);
    setStep(2);
  };

  if (step === 2) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🖌️</div>
            <h1 className="text-2xl font-bold text-gray-800">Almost there!</h1>
            <p className="text-gray-500 text-sm mt-1">
              Upload your KYC documents to verify your profile and go live.
            </p>
          </div>
          <KYCUploader
            role="PAINTER"
            onSubmit={async (data) => {
              console.log("KYC upload:", data);
              setReg(true);
            }}
            existingDocs={[]}
          />
          {registered && (
            <div className="mt-6 bg-green-50 text-green-700 rounded-xl p-4 text-center text-sm font-medium">
              ✅ Documents submitted! Your profile will be live within 24–48 hours.
              <br />
              <Link href="/painter/dashboard" className="underline font-semibold mt-2 inline-block">
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <span className="text-2xl">🎨</span>
            <span className="font-bold text-xl text-brand-600">repaint.com</span>
          </Link>
          <div className="flex items-center gap-2 justify-center text-4xl mb-3">🖌️</div>
          <h1 className="text-2xl font-bold text-gray-800">Register as a Painter</h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in your details to create your painter profile.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm p-8 space-y-6">
          {/* Personal Info */}
          <div>
            <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <span className="bg-brand-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">1</span>
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Full Name",    key: "name",  type: "text",  placeholder: "Ravi Kumar" },
                { label: "Email",        key: "email", type: "email", placeholder: "ravi@example.com" },
                { label: "Mobile (WhatsApp)", key: "phone", type: "tel", placeholder: "9876543210" },
                { label: "Password",     key: "password", type: "password", placeholder: "Min 8 characters" },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
                  <input
                    type={type}
                    {...register(key as keyof FormData)}
                    placeholder={placeholder}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                  {errors[key as keyof FormData] && (
                    <p className="text-red-500 text-xs mt-1">{errors[key as keyof FormData]?.message as string}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Professional Details */}
          <div>
            <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <span className="bg-brand-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">2</span>
              Professional Details
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Years of Experience</label>
                <input
                  type="number"
                  {...register("experience", { valueAsNumber: true })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Daily Rate (₹ / day)</label>
                <input
                  type="number"
                  {...register("dailyRate", { valueAsNumber: true })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {/* Specializations */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">
                Specializations (select all that apply)
              </label>
              <div className="flex flex-wrap gap-2">
                {SPECIALIZATIONS.map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => toggleSpec(spec)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      selectedSpecs.includes(spec)
                        ? "bg-brand-500 text-white border-brand-500"
                        : "bg-white text-gray-600 border-gray-300 hover:border-brand-400"
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
              {errors.specializations && (
                <p className="text-red-500 text-xs mt-1">{errors.specializations.message}</p>
              )}
            </div>
          </div>

          {/* Location */}
          <div>
            <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <span className="bg-brand-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">3</span>
              Service Location
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Full Address</label>
                <input
                  type="text"
                  {...register("address")}
                  placeholder="House no, Street, Area"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">City</label>
                <input
                  type="text"
                  {...register("city")}
                  placeholder="Bangalore"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Pincode</label>
                <input
                  type="text"
                  {...register("pincode")}
                  placeholder="560001"
                  maxLength={6}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Bio (optional)</label>
                <textarea
                  {...register("bio")}
                  rows={2}
                  placeholder="Tell customers about your experience and style…"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Continue to KYC Verification →
          </button>
        </form>
      </div>
    </div>
  );
}
