interface Props {
  scenarioSubtitle: string | null;
}

export default function Header({ scenarioSubtitle }: Props) {
  return (
    <div>
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">
        Alliance Web
      </h1>
      <p className="text-xs md:text-sm text-slate-400 mt-0.5 max-w-lg leading-snug">
        {scenarioSubtitle || "Explore the web of military, economic, diplomatic, and energy ties between 18 nations shaping the Middle East."}
      </p>
    </div>
  );
}
