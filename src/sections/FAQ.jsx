import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  return (
    <section id="faqs" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo max-w-4xl space-y-10">
        <SectionHeading
          align="center"
          eyebrow="Frequently Asked Questions"
          title="Clear Answers on Security Concepts & This Demonstration."
          description="Understand camera categories, analog vs IP differences, privacy boundaries and the strictly static nature of this demonstration showcase."
        />
        <FAQAccordion />
      </div>
    </section>
  );
}
