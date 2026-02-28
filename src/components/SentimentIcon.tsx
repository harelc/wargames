interface Props {
  sentiment: string;
  size?: number;
}

export default function SentimentIcon({ sentiment, size = 18 }: Props) {
  if (sentiment === "positive") {
    // Olive branch / peace
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" className="inline-block shrink-0" style={{ verticalAlign: "middle" }}>
        <path d="M3 13L13 3" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" fill="none" />
        <ellipse cx="10.5" cy="3.5" rx="3" ry="1.8" transform="rotate(-30 10.5 3.5)" fill="#16A34A" opacity="0.55" />
        <ellipse cx="7.5" cy="6.5" rx="2.8" ry="1.6" transform="rotate(-30 7.5 6.5)" fill="#16A34A" opacity="0.55" />
        <ellipse cx="4.5" cy="9.5" rx="2.4" ry="1.4" transform="rotate(-30 4.5 9.5)" fill="#16A34A" opacity="0.55" />
      </svg>
    );
  }
  if (sentiment === "negative") {
    // Crossed swords
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" className="inline-block shrink-0" style={{ verticalAlign: "middle" }}>
        <line x1="3" y1="13" x2="13" y2="3" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
        <line x1="13" y1="13" x2="3" y2="3" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
        <line x1="11" y1="2.5" x2="13.5" y2="5" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="2.5" y1="5" x2="5" y2="2.5" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  // Neutral — dash
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="inline-block shrink-0" style={{ verticalAlign: "middle" }}>
      <line x1="3" y1="8" x2="13" y2="8" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
