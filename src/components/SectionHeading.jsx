export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-3xl ${alignClass}`} data-aos="fade-up">
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] mb-3 ${
            dark ? 'text-[#37C9DD]' : 'text-[#373B82]'
          }`}
        >
          <span
            className={`inline-block h-[2px] w-5 ${
              dark ? 'bg-[#37C9DD]' : 'bg-[#373B82]'
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-heading font-bold leading-[1.12] tracking-tight ${
          dark ? 'text-white' : 'text-[#202837]'
        }`}
        style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            dark ? 'text-[#B9C4D6]' : 'text-[#677486]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
