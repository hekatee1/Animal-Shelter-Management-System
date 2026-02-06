const SectionHeader = ({ eyebrow, title, subtitle, align = 'center', fullWidth = false }) => {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';
  const subtitleWidth = fullWidth ? 'max-w-none' : 'max-w-2xl';
  return (
    <div className={`flex flex-col gap-2 ${alignment}`}>
      {eyebrow && <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</span>}
      {title && <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2>}
      {subtitle && <p className={`${subtitleWidth} text-sm text-slate-600 sm:text-base`}>{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;

