import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { CHINA_HUBS } from "@/mocks/chinaHubs";
import { getHospitalsByCountry } from "@/lib/api/hospitals";
import { HospitalCard } from "@/components/cards/HospitalCard";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, ArrowRight, Plane, CheckCircle2, ShieldCheck } from "lucide-react";

export function generateStaticParams() {
  const locales = ["en", "bn"];
  return locales.flatMap((locale) =>
    CHINA_HUBS.map((hub) => ({ locale, hub: hub.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; hub: string }>;
}): Promise<Metadata> {
  const { locale, hub: hubSlug } = await params;
  const hub = CHINA_HUBS.find((h) => h.slug === hubSlug);
  const isBn = locale === "bn";

  if (!hub) {
    return { title: "Hub Not Found | MediBridge Healthcare" };
  }

  return {
    title: isBn
      ? `${hub.nameBn} | চীন চিকিৎসা হাব | মেডিব্রিজ হেলথকেয়ার`
      : `${hub.name} | China Medical Hub | MediBridge Healthcare`,
    description: isBn ? hub.overviewBn : hub.overview,
  };
}

export default async function ChinaHubPage({
  params,
}: {
  params: Promise<{ locale: string; hub: string }>;
}) {
  const { locale, hub: hubSlug } = await params;
  setRequestLocale(locale);
  const isBn = locale === "bn";

  const hub = CHINA_HUBS.find((h) => h.slug === hubSlug);
  if (!hub) {
    notFound();
  }

  const chinaHospitals = await getHospitalsByCountry("China");
  const hubHospitals = chinaHospitals.filter((h) =>
    h.city.toLowerCase().includes(hub.cityMatch.toLowerCase())
  );
  const otherHubs = CHINA_HUBS.filter((h) => h.slug !== hub.slug);

  return (
    <div className="bg-[#F3F6F5] min-h-screen pb-20">
      {/* Hub Header */}
      <section className="bg-[#102D46] text-white py-12 md:py-16 border-b border-[#183F5B]">
        <div className="container-custom space-y-5">
          <Link
            href="/destinations/china"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isBn ? "চীন গাইডে ফিরে যান" : "Back to China Medical Guide"}</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#183F5B] border border-white/15 text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              <Plane className="w-3.5 h-3.5" />
              <span>{isBn ? hub.flightFromDhakaBn : hub.flightFromDhaka}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              {isBn ? hub.nameBn : hub.name}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {isBn ? hub.overviewBn : hub.overview}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {(isBn ? hub.keyFocusBn : hub.keyFocus).map((focus) => (
                <span
                  key={focus}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded bg-white/10 text-white border border-white/15"
                >
                  <CheckCircle2 className="w-3 h-3 text-[#147D78]" />
                  {focus}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container-custom pt-12 space-y-12">
        {/* Hub Hospitals List with Network Status */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#147D78] uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>{isBn ? "নেটওয়ার্ক সম্প্রসারিত হচ্ছে" : "Network Growing"}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102D46]">
                {isBn
                  ? `${hub.cityMatch}-এর টার্গেট ও পার্টনার হাসপাতাল (${hubHospitals.length})`
                  : `${hub.cityMatch} Target & Partner Network (${hubHospitals.length})`}
              </h2>
            </div>
            <span className="text-xs text-[#647580]">
              {isBn
                ? "প্রতিটি হাসপাতালের বর্তমান স্ট্যাটাস (পার্টনার / অনবোর্ডিং) প্রদর্শিত হচ্ছে"
                : "Showing live status per hospital (Partner / In Onboarding)"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hubHospitals.map((hospital) => (
              <HospitalCard key={hospital.id} hospital={hospital} locale={locale} />
            ))}
          </div>
        </section>

        {/* Other China Hubs */}
        <section className="space-y-4 pt-6 border-t border-[#E1E7E8]">
          <h3 className="text-lg font-bold text-[#102D46]">
            {isBn ? "চীনের অন্যান্য মেডিকেল হাব" : "Other China Medical Hubs"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherHubs.map((other) => (
              <Link
                key={other.slug}
                href={`/destinations/china/${other.slug}`}
                className="bg-white border border-[#E1E7E8] rounded-lg p-5 hover:border-[#147D78] transition-colors flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-[#102D46] text-sm">
                    {isBn ? other.nameBn : other.name}
                  </div>
                  <div className="text-xs text-[#647580] mt-0.5">
                    {isBn ? other.flightFromDhakaBn : other.flightFromDhaka}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#147D78] shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#102D46] text-white rounded-lg p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold">
            {isBn
              ? `${hub.cityMatch}-এ চিকিৎসার জন্য ফ্রি কেস রিভিউ নিন`
              : `Request a Free Case Review for ${hub.cityMatch}`}
          </h2>
          <p className="text-sm text-white/80 max-w-xl mx-auto">
            {isBn
              ? "আপনার মেডিকেল রিপোর্ট জমা দিন এবং আমাদের সমন্বয় টিম থেকে সম্ভাব্য চিকিৎসা ও ভিসা নির্দেশনা নিন।"
              : "Submit your diagnostic records for preliminary clinical evaluation, hub matching, and visa guidance."}
          </p>
          <Button href="/inquiry?destination=CN" variant="teal" size="md">
            {isBn ? "ফ্রি কেস রিভিউ শুরু করুন" : "Start Free Case Review"}
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </section>
      </div>
    </div>
  );
}
