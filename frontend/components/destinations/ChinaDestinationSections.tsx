import React from "react";
import { Link } from "@/i18n/routing";
import { Hospital } from "@/types";
import {
  CHINA_HUBS,
  CHINA_SPECIALTY_GUIDES,
  CHINA_COST_COMPARISON,
  CHINA_PRACTICAL_GUIDE,
  CHINA_REASSURANCE_ITEMS,
} from "@/mocks/chinaHubs";
import {
  MapPin,
  Plane,
  ArrowRight,
  Stethoscope,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Info,
} from "lucide-react";

interface ChinaDestinationSectionsProps {
  locale: string;
  hospitals: Hospital[];
}

export const ChinaDestinationSections: React.FC<ChinaDestinationSectionsProps> = ({
  locale,
  hospitals,
}) => {
  const isBn = locale === "bn";

  return (
    <div className="space-y-16">
      {/* 1. Four China Medical Hubs */}
      <section className="space-y-6" id="china-hubs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#147D78] uppercase tracking-wider mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{isBn ? "চীনের ৪টি প্রধান মেডিকেল হাব" : "4 China Medical Hubs"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102D46]">
              {isBn ? "শহরভিত্তিক চিকিৎসাকেন্দ্র ও রুট" : "City Medical Hubs & Routes"}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#147D78]/10 text-[#147D78] text-xs font-medium self-start sm:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#147D78]" />
            {isBn ? "নেটওয়ার্ক সম্প্রসারিত হচ্ছে" : "Network Growing"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHINA_HUBS.map((hub) => {
            const hubHospitals = hospitals.filter((h) =>
              h.city.toLowerCase().includes(hub.cityMatch.toLowerCase())
            );
            const partnerCount = hubHospitals.filter((h) => h.partnershipStatus !== "proposed").length;
            const onboardingCount = hubHospitals.filter((h) => h.partnershipStatus === "proposed").length;

            return (
              <Link
                key={hub.slug}
                href={`/destinations/china/${hub.slug}`}
                className="group bg-white border border-[#E1E7E8] rounded-lg p-6 hover:border-[#147D78] transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-[#102D46] group-hover:text-[#147D78] transition-colors">
                        {isBn ? hub.nameBn : hub.name}
                      </h3>
                      <p className="text-xs text-[#147D78] font-medium mt-0.5 flex items-center gap-1.5">
                        <Plane className="w-3.5 h-3.5" />
                        <span>{isBn ? hub.flightFromDhakaBn : hub.flightFromDhaka}</span>
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F3F6F5] text-[#102D46] border border-[#E1E7E8] shrink-0">
                      {hubHospitals.length} {isBn ? "হাসপাতাল" : "Hospitals"}
                    </span>
                  </div>

                  <p className="text-sm text-[#647580] leading-relaxed">
                    {isBn ? hub.overviewBn : hub.overview}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {(isBn ? hub.keyFocusBn : hub.keyFocus).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded bg-[#F3F6F5] text-[#172B3A] border border-[#E1E7E8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E1E7E8] flex items-center justify-between text-xs">
                  <span className="text-[#647580]">
                    {partnerCount > 0 && `${partnerCount} ${isBn ? "পার্টনার" : "Partner"} • `}
                    {onboardingCount} {isBn ? "অনবোর্ডিং চলছে" : "In Onboarding"}
                  </span>
                  <span className="font-semibold text-[#147D78] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    {isBn ? "হাব দেখুন" : "View Hub"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 2. China Specialty Guides */}
      <section className="space-y-6" id="specialty-guides">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#147D78] uppercase tracking-wider mb-1">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{isBn ? "চীনের বিশেষায়িত চিকিৎসা গাইড" : "China Specialty Guides"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#102D46]">
            {isBn ? "সহজ ভাষায় প্রধান চিকিৎসা বিভাগসমূহ" : "Core Clinical Pillars in Plain Language"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHINA_SPECIALTY_GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="bg-white border border-[#E1E7E8] rounded-lg p-6 space-y-3"
            >
              <h3 className="text-lg font-bold text-[#102D46]">
                {isBn ? guide.titleBn : guide.title}
              </h3>
              <p className="text-sm text-[#647580] leading-relaxed">
                {isBn ? guide.summaryBn : guide.summary}
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {(isBn ? guide.highlightsBn : guide.highlights).map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#147D78] bg-[#147D78]/10 px-2.5 py-1 rounded"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Cost Transparency & Comparison */}
      <section className="space-y-6" id="cost-transparency">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#147D78] uppercase tracking-wider mb-1">
            <DollarSign className="w-3.5 h-3.5" />
            <span>{isBn ? "খরচের স্বচ্ছতা ও তুলনা" : "Cost Transparency"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#102D46]">
            {isBn
              ? "সম্ভাব্য খরচের ধারণা: চীন বনাম থাইল্যান্ড, ভারত ও বাংলাদেশ"
              : "Indicative Cost Comparison: China vs Thailand, India & Local"}
          </h2>
        </div>

        <div className="bg-white border border-[#E1E7E8] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F3F6F5] border-b border-[#E1E7E8] text-xs uppercase tracking-wider text-[#647580]">
                  <th className="py-3.5 px-4 font-semibold">{isBn ? "চিকিৎসা / প্রক্রিয়া" : "Procedure"}</th>
                  <th className="py-3.5 px-4 font-semibold text-[#147D78]">{isBn ? "চীন (প্রধান)" : "China (Primary)"}</th>
                  <th className="py-3.5 px-4 font-semibold">{isBn ? "থাইল্যান্ড" : "Thailand"}</th>
                  <th className="py-3.5 px-4 font-semibold">{isBn ? "ভারত" : "India"}</th>
                  <th className="py-3.5 px-4 font-semibold">{isBn ? "বাংলাদেশ (স্থানীয়)" : "Bangladesh (Local)"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E7E8]">
                {CHINA_COST_COMPARISON.map((row) => (
                  <tr key={row.procedure} className="hover:bg-[#F3F6F5]/50">
                    <td className="py-3.5 px-4 font-medium text-[#102D46]">
                      {isBn ? row.procedureBn : row.procedure}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#147D78]">{row.china}</td>
                    <td className="py-3.5 px-4 text-[#647580]">{row.thailand}</td>
                    <td className="py-3.5 px-4 text-[#647580]">{row.india}</td>
                    <td className="py-3.5 px-4 text-[#647580]">{row.local}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-[#F3F6F5] px-4 py-3 border-t border-[#E1E7E8] flex items-start gap-2 text-xs text-[#647580]">
            <Info className="w-4 h-4 text-[#102D46] shrink-0 mt-0.5" />
            <span>
              {isBn
                ? "দ্রষ্টব্য: উল্লিখিত মূল্যসমূহ শুধুমাত্র প্রাথমিক ধারণা (USD)। প্রকৃত খরচ রোগীর রিপোর্ট, হাসপাতালের ধরন এবং চিকিৎসা প্রোটোকলের ওপর নির্ভর করে এবং সরাসরি হাসপাতালের অফিশিয়াল বিলের মাধ্যমে নির্ধারিত হয়।"
                : "Disclaimer: Figures above are indicative ranges (USD) for reference only. Actual costs depend on clinical complexity, hospital selection, and inpatient duration, and are billed directly at official hospital tariffs."}
            </span>
          </div>
        </div>
      </section>

      {/* 4. Practical Guide for Bangladeshi Families */}
      <section className="space-y-6" id="practical-guide">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#147D78] uppercase tracking-wider mb-1">
            <Plane className="w-3.5 h-3.5" />
            <span>{isBn ? "বাস্তবসম্মত ভ্রমণ ও চিকিৎসা গাইড" : "Practical Guide"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#102D46]">
            {isBn
              ? "ভিসা, ফ্লাইট রুট, আবাসন, পেমেন্ট ও করণীয়"
              : "Visa, Dhaka Flight Routes, Accommodation, Payment & Checklist"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHINA_PRACTICAL_GUIDE.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#E1E7E8] rounded-lg p-6 space-y-2"
            >
              <h3 className="text-base font-bold text-[#102D46]">
                {isBn ? item.titleBn : item.title}
              </h3>
              <p className="text-sm text-[#647580] leading-relaxed">
                {isBn ? item.descBn : item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Why China & Patient Reassurance */}
      <section className="space-y-6" id="reassurance">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#147D78] uppercase tracking-wider mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isBn ? "রোগীর আস্থা ও নিরাপত্তা" : "Patient Reassurance"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#102D46]">
            {isBn
              ? "চীন কেন নিরাপদ, স্বীকৃত এবং সাধারণ দুশ্চিন্তার সমাধান"
              : "Why China, Accreditation Explained & Common Worries"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHINA_REASSURANCE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#E1E7E8] rounded-lg p-6 space-y-2"
            >
              <h3 className="text-base font-bold text-[#102D46]">
                {isBn ? item.titleBn : item.title}
              </h3>
              <p className="text-sm text-[#647580] leading-relaxed">
                {isBn ? item.descBn : item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
