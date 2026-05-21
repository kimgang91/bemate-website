type Props = {
  className?: string;
  variant?: "primary" | "ghost";
  children?: React.ReactNode;
};

const SMART_STORE_URL = "https://smartstore.naver.com/bemate9192";

export default function BuyButton({
  className = "",
  variant = "primary",
  children = "스마트스토어에서 구매하기",
}: Props) {
  const base = variant === "primary" ? "btn-primary" : "btn-ghost";
  return (
    <a
      href={SMART_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${className}`}
    >
      {children}
      <span aria-hidden>→</span>
    </a>
  );
}
