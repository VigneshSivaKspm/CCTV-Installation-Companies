import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PRICING_CONCEPTS, PRICING_FACTORS } from '../data/pricing';
import { BRAND } from '../config/brand';

export default function PricingInformation() {
  return (
    <section id="pricing" className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Demonstration Pricing and Quotation Information"
          title="Understand What Goes into a Security System Quote."
          description="Explore illustrative sample service concepts and the technical factors that influence real-world security quotations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-aos="fade-up">
          {/* Pricing Table */}
          <div className="lg:col-span-7 bg-white border border-[#D9E1EC] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  Fictional demonstration sample service pricing concepts
                </caption>
                <thead>
                  <tr className="bg-[#111622] text-white">
                    <th scope="col" className="px-5 py-4 font-heading font-bold text-base">
                      Service Concept
                    </th>
                    <th scope="col" className="px-5 py-4 font-heading font-bold text-base text-right">
                      Illustrative Sample Fee
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF1F7]">
                  {PRICING_CONCEPTS.map((row) => (
                    <tr key={row.service} className="hover:bg-[#F8FAFD]">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-sm sm:text-base text-[#202837]">
                          {row.service}
                        </p>
                        <p className="text-xs text-[#677486] mt-0.5">{row.note}</p>
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <span
                          className={`font-mono-tech text-sm font-semibold px-2.5 py-1 rounded ${
                            row.isCustom
                              ? 'bg-[#E8EBF9] text-[#373B82]'
                              : 'bg-[#EDF1F7] text-[#202837]'
                          }`}
                        >
                          {row.fee}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Factors Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#D9E1EC] rounded-xl p-6 space-y-4">
              <h3 className="font-heading font-bold text-2xl text-[#202837]">
                What Influences Actual Quotations
              </h3>
              <ul className="space-y-2.5 text-sm text-[#303847]">
                {PRICING_FACTORS.map((factor) => (
                  <li key={factor} className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#373B82] shrink-0" aria-hidden="true" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-[#111622] text-white p-5 text-xs sm:text-sm border border-white/10">
              <Info className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{BRAND.notices.pricingDemo}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
