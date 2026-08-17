"use client";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa";
interface CTAButtonProps {
  href?: string;
  label?: string;
  className?: string;
  onClick?: () => void;
}
export default function CTAButton({
  href = "#",
  label = "Mulai Eksplorasi",
  className = "",
  onClick,
}: CTAButtonProps) {
  const content = (
    <>
      <span className="italic font-medium bg-[#292929] rounded-full border px-4 py-2 border-gray-500/35">
        {label}
      </span>
      <span className="arrow-icon rounded-lg bg-black  ">
        <FaLocationArrow size={10} />
      </span>
    </>
  );
  if (onClick) {
    return (
      <button className={`cta-button ${className}`} onClick={onClick}>
        {content}
      </button>
    );
  }
  return (
    <Link href={href} className={`cta-button ${className}`}>
      {content}
    </Link>
  );
}
