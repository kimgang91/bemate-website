type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: Props) {
  return (
    <div
      className={`${
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      } ${className}`}
    >
      {eyebrow && <p className="text-eyebrow mb-3">{eyebrow}</p>}
      <h2 className="heading-display text-[1.625rem] leading-[1.25] text-balance sm:text-3xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-7 text-cocoa-400 md:text-lg md:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}
