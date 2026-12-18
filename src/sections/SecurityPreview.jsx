import SectionHeading from '../components/SectionHeading';
import StaticSecurityPreview from '../components/StaticSecurityPreview';

export default function SecurityPreview() {
  return (
    <section
      id="security-preview"
      className="section-pad bg-[#1C2433] text-white border-b border-white/10 bg-tech-grid-dark"
    >
      <div className="container-leo space-y-10">
        <SectionHeading
          dark
          eyebrow="Demonstration Security System Interface"
          title="Connected Security, Clearly Visualised."
          description="Explore how a multi-camera security interface presents zone information using static, non-sensitive demonstration photographs."
        />
        <StaticSecurityPreview />
      </div>
    </section>
  );
}
