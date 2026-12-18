import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SecurityPackageCard from '../components/SecurityPackageCard';
import { SECURITY_PACKAGES } from '../data/securityPackages';
import { BRAND } from '../config/brand';

export default function SecurityPackages() {
  return (
    <section id="packages" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Security System Packages"
          title="Discover Security System Concepts for Different Properties."
          description="Four illustrative system tiers demonstrating how camera count, recorder capacity and assessment needs scale across property sizes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SECURITY_PACKAGES.map((pkg, idx) => (
            <SecurityPackageCard key={pkg.id} pkg={pkg} delay={idx * 70} />
          ))}
        </div>

        <div
          className="flex items-start gap-2.5 rounded-lg bg-[#E8EBF9] border border-[#373B82]/20 p-4 text-xs sm:text-sm text-[#202837]"
          data-aos="fade-up"
        >
          <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-medium">{BRAND.notices.packagesDemo}</p>
        </div>
      </div>
    </section>
  );
}
