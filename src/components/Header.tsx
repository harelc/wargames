import { useI18n } from "../i18n/context";

interface Props {
  scenarioSubtitle: string | null;
  scenarioId: string | null;
}

export default function Header({ scenarioSubtitle, scenarioId }: Props) {
  const { t, scenario } = useI18n();
  const sub = scenarioId ? scenario(scenarioId)?.subtitle : null;

  return (
    <div>
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">
        {t.title}
      </h1>
      <p className="text-xs md:text-sm text-slate-400 mt-0.5 max-w-lg leading-snug">
        {sub || scenarioSubtitle || t.defaultSubtitle}
      </p>
    </div>
  );
}
