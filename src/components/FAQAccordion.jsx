import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="space-y-3" data-aos="fade-up">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;
        return (
          <div
            key={item.question}
            className={`rounded-lg border transition-colors ${
              isOpen
                ? 'bg-white border-[#373B82]/40 shadow-sm'
                : 'bg-white border-[#D9E1EC] hover:border-[#373B82]/30'
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-heading font-semibold text-lg text-[#202837]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#373B82] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-4 text-sm sm:text-[15px] text-[#677486] leading-relaxed border-t border-[#EDF1F7] pt-3"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
