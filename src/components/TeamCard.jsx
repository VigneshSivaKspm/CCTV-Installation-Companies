export default function TeamCard({ member, delay = 0 }) {
  return (
    <article
      className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden flex flex-col"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="relative aspect-[4/4] bg-[#1C2433] overflow-hidden">
        <img
          src={member.image}
          alt={member.alt}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
        <span className="absolute bottom-3 left-3 font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#111622]/85 text-[#37C9DD] border border-white/10">
          Demo Profile
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-heading font-bold text-xl text-[#202837]">{member.name}</h3>
        <p className="text-xs font-mono-tech uppercase tracking-wider text-[#373B82] mt-1">
          {member.role}
        </p>
        <p className="mt-3 text-sm text-[#677486] leading-relaxed">{member.focus}</p>
      </div>
    </article>
  );
}
