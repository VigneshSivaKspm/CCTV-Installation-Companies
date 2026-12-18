import { Info, Lock } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function DemoSecurityEnquiry() {
  return (
    <div
      className="bg-white border border-[#D9E1EC] rounded-xl p-6 sm:p-8 shadow-sm"
      data-aos="fade-up"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#EDF1F7]">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#373B82]">
            Static Demonstration Form
          </span>
          <h3 className="font-heading font-bold text-2xl text-[#202837] mt-0.5">
            Demonstration Consultation Interface
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1 rounded bg-[#E8EBF9] text-[#373B82]">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Non-Submitting Demo</span>
        </span>
      </div>

      {/* Prominent Demo Notice */}
      <div className="mb-6 flex items-start gap-2.5 rounded-lg bg-[#EDF1F7] border border-[#D9E1EC] p-4 text-xs sm:text-sm text-[#202837]">
        <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-medium">{BRAND.notices.enquiryDemo}</p>
      </div>

      {/* Strictly disabled / static demonstration controls that collect, retain, or transmit no data */}
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Demonstration security consultation interface"
        className="space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="demo-full-name"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
            >
              Full Name
            </label>
            <input
              id="demo-full-name"
              type="text"
              disabled
              readOnly
              value="Sample Visitor Name (Demo Only)"
              className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#677486] cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-contact-number"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
            >
              Contact Number
            </label>
            <input
              id="demo-contact-number"
              type="tel"
              disabled
              readOnly
              value="+91 XXXXX XXXXX"
              className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm font-mono-tech text-[#677486] cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-email"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
            >
              Email Address
            </label>
            <input
              id="demo-email"
              type="email"
              disabled
              readOnly
              value="visitor@example.com"
              className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#677486] cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="demo-property-category"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
            >
              Property Category
            </label>
            <select
              id="demo-property-category"
              disabled
              defaultValue="Residential Property"
              className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#677486] cursor-not-allowed"
            >
              <option>Residential Property</option>
              <option>Commercial Building / Office</option>
              <option>Retail Business</option>
              <option>Warehouse / Industrial Facility</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="demo-security-service"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
            >
              Required Security Service
            </label>
            <select
              id="demo-security-service"
              disabled
              defaultValue="New CCTV Installation Concept"
              className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#677486] cursor-not-allowed"
            >
              <option>New CCTV Installation Concept</option>
              <option>System Upgrade Assessment</option>
              <option>Maintenance &amp; Support Concept</option>
              <option>Access Control Concept</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="demo-camera-type"
              className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
            >
              Preferred Camera Type
            </label>
            <select
              id="demo-camera-type"
              disabled
              defaultValue="Dome / Bullet Mix (Illustrative)"
              className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#677486] cursor-not-allowed"
            >
              <option>Dome / Bullet Mix (Illustrative)</option>
              <option>IP Camera Architecture</option>
              <option>Turret / Video Doorbell Concept</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="demo-equipment-req"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
          >
            Illustrative Equipment Requirements
          </label>
          <input
            id="demo-equipment-req"
            type="text"
            disabled
            readOnly
            value="General entrance & perimeter visibility concept (non-sensitive)"
            className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#677486] cursor-not-allowed"
          />
        </div>

        <div>
          <label
            htmlFor="demo-additional-req"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[#303847] mb-1.5"
          >
            Additional General Requirements
          </label>
          <textarea
            id="demo-additional-req"
            rows={3}
            disabled
            readOnly
            value="General consultation overview without sharing addresses, network credentials or sensitive property details."
            className="w-full rounded-md border border-[#D9E1EC] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#677486] cursor-not-allowed resize-none"
          />
        </div>

        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full sm:w-auto px-6 py-3 rounded-md bg-[#373B82]/75 text-white font-semibold text-sm cursor-not-allowed border border-[#373B82]/30"
        >
          Request Security Consultation — Demo
        </button>
      </form>
    </div>
  );
}
