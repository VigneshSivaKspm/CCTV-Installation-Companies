import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TeamCard from '../components/TeamCard';
import { TEAM_MEMBERS } from '../data/team';
import { BRAND } from '../config/brand';

export default function Team() {
  return (
    <section id="team" className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Meet the Security Solutions Team"
          title="Professional People Behind Intelligent Security."
          description="Fictional demonstration team profiles representing installation coordination, network architecture, consultation and maintenance support roles."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamCard key={member.id} member={member} delay={idx * 70} />
          ))}
        </div>

        <div
          className="flex items-start gap-2.5 rounded-lg bg-white border border-[#D9E1EC] p-4 text-xs sm:text-sm text-[#303847]"
          data-aos="fade-up"
        >
          <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-medium">{BRAND.notices.teamDemo}</p>
        </div>
      </div>
    </section>
  );
}
