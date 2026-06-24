interface NotJustChatbotPanelProps {
  reasonZh: string;
  highlightsZh: string[];
}

export function NotJustChatbotPanel({ reasonZh, highlightsZh }: NotJustChatbotPanelProps) {
  return (
    <div className="premium-card p-6 space-y-4">
      <h3 className="text-base font-semibold text-white">为什么不是普通 GPT 提问？</h3>

      <div className="section-divider" />

      <p className="text-sm text-slate-300 leading-relaxed">{reasonZh}</p>

      {highlightsZh.length > 0 ? (
        <ul className="space-y-2">
          {highlightsZh.map((h, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
              <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg
                  className="w-2.5 h-2.5 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              {h}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
