import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import EquipmentCard from '../components/EquipmentCard';
import EquipmentDetailModal from '../components/EquipmentDetailModal';
import { EQUIPMENT_CONCEPTS } from '../data/equipment';

export default function FeaturedEquipment() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section id="equipment" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Featured Security Equipment"
            title="Technology Designed Around Security."
            description="Explore eight fictional LEO demonstration product concepts across cameras, recorders and entry hardware. All names and specifications are illustrative."
          />
          <span className="self-start md:self-auto font-mono-tech text-xs uppercase tracking-wider px-3 py-1.5 rounded bg-[#E8EBF9] text-[#373B82] border border-[#373B82]/20 shrink-0">
            Fictional Hardware Concepts
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EQUIPMENT_CONCEPTS.map((item, idx) => (
            <EquipmentCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
              delay={(idx % 4) * 60}
            />
          ))}
        </div>
      </div>

      <EquipmentDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
