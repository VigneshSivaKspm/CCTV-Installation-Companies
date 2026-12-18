import SectionHeading from '../components/SectionHeading';
import InstallationTimeline from '../components/InstallationTimeline';

export default function InstallationProcess() {
  return (
    <section
      id="installation-process"
      className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]"
    >
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="CCTV Installation Process"
          title="A Thoughtfully Planned Security Journey."
          description="Eight structured stages illustrating how legitimate requirement discussion, site assessment, privacy-conscious planning and maintenance fit together."
        />
        <InstallationTimeline />
      </div>
    </section>
  );
}
