import { useState } from 'react';
import { ArrowRight, CheckCircle2, Info, Search } from 'lucide-react';
import { BRAND } from '../config/brand';

const PROPERTY_TYPES = [
  'Individual Home',
  'Apartment',
  'Retail Shop',
  'Office',
  'Warehouse',
  'Factory',
  'Commercial Building',
];

const SECURITY_REQUIREMENTS = [
  'New CCTV Installation',
  'Existing System Upgrade',
  'Camera Maintenance',
  'Recorder Assessment',
  'Access Control Concepts',
  'General Security Consultation',
];

const SYSTEM_PREFERENCES = [
  'Analog CCTV',
  'IP Camera System',
  'Wireless Camera Concepts',
  'Not Sure',
];

function getRelevantSolutions(property, requirement, preference) {
  const results = [];

  if (requirement === 'New CCTV Installation' || requirement === 'General Security Consultation') {
    if (property === 'Individual Home' || property === 'Apartment') {
      results.push({
        title: 'Residential CCTV Installation',
        category: 'Camera Installation',
        href: '#solutions',
        note: `Suitable entry-point and perimeter concepts for ${property.toLowerCase()} environments.`,
      });
    } else if (property === 'Warehouse' || property === 'Factory') {
      results.push({
        title: 'Industrial Surveillance Systems',
        category: 'Camera Installation',
        href: '#industrial-security',
        note: `Structured loading-bay and perimeter visibility concepts for ${property.toLowerCase()} facilities.`,
      });
    } else {
      results.push({
        title: 'Commercial CCTV Installation',
        category: 'Camera Installation',
        href: '#commercial-security',
        note: `Organised lobby, sales floor and corridor concepts tailored for ${property.toLowerCase()} settings.`,
      });
    }
  }

  if (requirement === 'Existing System Upgrade') {
    results.push({
      title: 'CCTV System Upgrades',
      category: 'Integrated Property Security',
      href: '#solutions',
      note: 'Compatibility-focused evaluation of existing cabling, camera hardware and recording units.',
    });
  }

  if (requirement === 'Camera Maintenance') {
    results.push({
      title: 'CCTV Maintenance',
      category: 'Recording & System Support',
      href: '#maintenance',
      note: 'Preventive inspection of lens clarity, connections, housing integrity and recording health.',
    });
  }

  if (requirement === 'Recorder Assessment') {
    results.push({
      title: 'DVR and NVR Solutions',
      category: 'Recording & System Support',
      href: '#recording-systems',
      note: 'Local recording capacity, retention planning and authorised access review.',
    });
  }

  if (requirement === 'Access Control Concepts') {
    results.push({
      title: 'Access Control Solutions',
      category: 'Integrated Property Security',
      href: '#access-control',
      note: 'Card-based entry, visitor intercom and consent-aware doorway monitoring concepts.',
    });
  }

  if (preference === 'IP Camera System') {
    results.push({
      title: 'IP Camera Systems',
      category: 'Camera Installation',
      href: '#technology-comparison',
      note: 'Network-based camera and NVR architecture with structured cybersecurity practices.',
    });
  } else if (preference === 'Analog CCTV') {
    results.push({
      title: 'Analog CCTV Systems',
      category: 'Camera Installation',
      href: '#technology-comparison',
      note: 'Traditional coaxial camera and compatible DVR recording concepts.',
    });
  } else if (preference === 'Wireless Camera Concepts') {
    results.push({
      title: 'Wireless Camera Concepts',
      category: 'Camera Installation',
      href: '#camera-systems',
      note: 'Selective wireless placement subject to signal stability and local power availability.',
    });
  } else {
    results.push({
      title: 'Analog vs IP Technology Comparison',
      category: 'Educational Guidance',
      href: '#technology-comparison',
      note: 'Side-by-side overview to help compare network and analog architectures before site review.',
    });
  }

  results.push({
    title: 'Responsible Surveillance & Privacy',
    category: 'Planning Principle',
    href: '#responsible-surveillance',
    note: 'Ensuring camera framing respects visitors, household members, staff and neighbouring spaces.',
  });

  return results.slice(0, 3);
}

export default function SecuritySolutionFinder() {
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0]);
  const [requirement, setRequirement] = useState(SECURITY_REQUIREMENTS[0]);
  const [preference, setPreference] = useState(SYSTEM_PREFERENCES[1]);
  const [submittedSelection, setSubmittedSelection] = useState({
    propertyType: PROPERTY_TYPES[0],
    requirement: SECURITY_REQUIREMENTS[0],
    preference: SYSTEM_PREFERENCES[1],
  });

  const handleFind = (e) => {
    e.preventDefault();
    setSubmittedSelection({ propertyType, requirement, preference });
  };

  const matchedSolutions = getRelevantSolutions(
    submittedSelection.propertyType,
    submittedSelection.requirement,
    submittedSelection.preference
  );

  return (
    <div
      className="bg-white border border-[#D9E1EC] rounded-xl p-6 sm:p-8 shadow-sm"
      data-aos="fade-up"
    >
      <form onSubmit={handleFind} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-end">
        <div>
          <label
            htmlFor="finder-property"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-2"
          >
            Property Type
          </label>
          <select
            id="finder-property"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm font-medium text-[#202837] focus:border-[#373B82]"
          >
            {PROPERTY_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="finder-requirement"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-2"
          >
            Security Requirement
          </label>
          <select
            id="finder-requirement"
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm font-medium text-[#202837] focus:border-[#373B82]"
          >
            {SECURITY_REQUIREMENTS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="finder-preference"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-2"
          >
            System Preference
          </label>
          <select
            id="finder-preference"
            value={preference}
            onChange={(e) => setPreference(e.target.value)}
            className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm font-medium text-[#202837] focus:border-[#373B82]"
          >
            {SYSTEM_PREFERENCES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#373B82] hover:bg-[#2C306D] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Find Relevant Solutions</span>
          </button>
        </div>
      </form>

      {/* Results Area */}
      <div className="mt-7 pt-6 border-t border-[#EDF1F7]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <p className="text-sm font-semibold text-[#202837]">
            Illustrative Concepts for{' '}
            <span className="text-[#373B82]">{submittedSelection.propertyType}</span> •{' '}
            <span className="text-[#373B82]">{submittedSelection.requirement}</span> •{' '}
            <span className="text-[#303847]">{submittedSelection.preference}</span>
          </p>
          <span className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#E8EBF9] text-[#373B82]">
            Static Demo Match
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {matchedSolutions.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group rounded-lg border border-[#D9E1EC] bg-[#F8FAFD] hover:bg-white hover:border-[#373B82]/50 p-4 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#373B82] mb-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#37C9DD]" aria-hidden="true" />
                  <span>{item.category}</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#202837] group-hover:text-[#373B82] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#677486] leading-relaxed">
                  {item.note}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#373B82]">
                <span>Explore concept</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-md bg-[#EDF1F7] px-4 py-3 text-xs text-[#303847]">
          <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{BRAND.notices.solutionFinderDemo}</p>
        </div>
      </div>
    </div>
  );
}
