import { Building2, Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import DeveloperCredit from './DeveloperCredit';

const SERVICE_LINKS = [
  { label: 'CCTV Installation', href: '#solutions' },
  { label: 'IP Camera Systems', href: '#technology-comparison' },
  { label: 'Analog CCTV Concepts', href: '#technology-comparison' },
  { label: 'CCTV Maintenance', href: '#maintenance' },
  { label: 'Recording Systems', href: '#recording-systems' },
  { label: 'Access Control', href: '#access-control' },
];

const SOLUTION_LINKS = [
  { label: 'Home Security', href: '#residential-security' },
  { label: 'Commercial Security', href: '#commercial-security' },
  { label: 'Industrial Security', href: '#industrial-security' },
  { label: 'Camera Systems', href: '#camera-systems' },
  { label: 'Security System Packages', href: '#packages' },
];

const COMPANY_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Installation Process', href: '#installation-process' },
  { label: 'Responsible Surveillance', href: '#responsible-surveillance' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#111622] text-[#C6D1E2] border-t border-white/10" data-aos="fade-in">
      <div className="container-leo pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-white rounded-md p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={BRAND.logoUrl}
                  alt={`${BRAND.name} official logo`}
                  className="h-9 w-auto object-contain"
                />
              </span>
              <div>
                <h3 className="font-heading font-bold text-xl text-white leading-tight">
                  {BRAND.name}
                </h3>
                <p className="text-xs font-mono-tech text-[#37C9DD] tracking-wide">
                  {BRAND.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#9BA8BC] leading-relaxed">
              A demonstration electronic security solutions company showcasing CCTV systems,
              installation concepts, recording equipment and responsible property security
              information.
            </p>

            {/* Demo Contact Details */}
            <div className="space-y-2 pt-2 text-xs text-[#B6C2D4]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.address} (Demo Placeholder)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#37C9DD] shrink-0" aria-hidden="true" />
                <span className="font-mono-tech">{BRAND.phone} (Demo Placeholder)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#37C9DD] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-mono-tech hover:text-[#37C9DD] transition-colors"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>

            {/* Demo Social Placeholders */}
            <div className="pt-2">
              <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#7E8CA0] mb-2">
                Social Channels (Demo Placeholders)
              </span>
              <div className="flex items-center gap-2.5">
                {[
                  { label: 'Website showcase placeholder', Icon: Globe },
                  { label: 'Corporate directory placeholder', Icon: Building2 },
                  { label: 'Share showcase placeholder', Icon: Share2 },
                ].map(({ label, Icon }) => (
                  <span
                    key={label}
                    role="img"
                    aria-label={label}
                    title={label}
                    className="w-9 h-9 rounded-md bg-[#1C2433] border border-white/10 flex items-center justify-center text-[#9BA8BC]"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2 — Security Services */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-base uppercase tracking-wider text-white mb-4">
              Security Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#9BA8BC] hover:text-[#37C9DD] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Security Solutions */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-base uppercase tracking-wider text-white mb-4">
              Security Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SOLUTION_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#9BA8BC] hover:text-[#37C9DD] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Company */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-base uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#9BA8BC] hover:text-[#37C9DD] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Demonstration Legal & Fictional Business Notice */}
        <div className="mt-10 pt-6 border-t border-white/10 space-y-4">
          <div className="bg-[#1C2433] border border-white/10 rounded-lg p-4 text-xs text-[#A8B4C7] leading-relaxed">
            {BRAND.notices.demoSite}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8A97AC]">
            <p>Copyright &copy; 2026 {BRAND.name}</p>
            <div className="flex items-center gap-5">
              <span>Privacy Policy — Demo</span>
              <span aria-hidden="true" className="text-white/20">
                •
              </span>
              <span>Terms and Conditions — Demo</span>
            </div>
          </div>
        </div>

        {/* Mandatory Legendary One Attribution at the absolute bottom */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
