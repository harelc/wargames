import { useI18n } from "../i18n/context";

export default function LangToggle() {
  const { locale, setLocale } = useI18n();
  const isHe = locale === "he";

  return (
    <button
      onClick={() => setLocale(isHe ? "en" : "he")}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold
        bg-slate-700 text-white shadow-sm hover:bg-slate-600
        transition-colors pointer-events-auto select-none"
      title={isHe ? "English" : "עברית"}
    >
      <span className="text-[13px] leading-none">{isHe ? "🇬🇧" : "🇮🇱"}</span>
      {isHe ? "EN" : "עב"}
    </button>
  );
}
