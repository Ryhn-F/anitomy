"use client";
interface FloatingLabelProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}
export default function FloatingLabel({
  text,
  className = "",
  style,
}: FloatingLabelProps) {
  return (
    <div className={`floating-label ${className}`} style={style}>
      {text}
    </div>
  );
}
