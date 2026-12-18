import SectionHeading from '../components/SectionHeading';
import SecuritySolutionFinder from '../components/SecuritySolutionFinder';

export default function SolutionFinder() {
  return (
    <section
      id="solution-finder"
      className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC] bg-tech-grid-light"
    >
      <div className="container-leo space-y-8">
        <SectionHeading
          eyebrow="Quick Security Solution Finder"
          title="Discover a Security Solution for Your Property."
          description="Select your property category, security objective and system preference to explore relevant static demonstration concepts."
        />
        <SecuritySolutionFinder />
      </div>
    </section>
  );
}
