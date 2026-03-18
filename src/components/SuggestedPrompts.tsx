import type { SuggestedPrompt } from '@/types';

interface SuggestedPromptsProps {
  onPromptClick: (text: string) => void;
  className?: string;
}

const DEFAULT_PROMPTS: SuggestedPrompt[] = [
  { id: 'create-alert', text: 'Create alert', category: 'action' },
  { id: 'error-spike', text: 'Why are error rates spiking', category: 'action' },
  { id: 'recent-anomalies', text: 'Summarize recent anomalies', category: 'action' },
  { id: 'new-workspace', text: 'Start a new workspace', category: 'workspace' },
];

export function SuggestedPrompts({ onPromptClick, className = '' }: SuggestedPromptsProps) {
  return (
    <div
      className={`flex flex-nowrap gap-3 overflow-x-auto overflow-y-visible scrollbar-none justify-center ${className}`}
      data-testid="suggested-prompts"
    >
      {DEFAULT_PROMPTS.map((prompt) => (
        <button
          key={prompt.id}
          onClick={() => onPromptClick(prompt.text)}
          className="flex shrink-0 items-center gap-2 rounded-full border border-sky-300/70 dark:border-sky-900 bg-white/60 px-3 py-2 text-xs text-oui-dark-shade transition-colors whitespace-nowrap hover:bg-white/80"
        >
          {prompt.category === 'workspace' && (
            <div
              className="size-4"
              style={{
                backgroundColor: 'rgb(var(--oui-primary))',
                WebkitMaskImage: 'url(./image/workspace.svg)',
                WebkitMaskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskImage: 'url(./image/workspace.svg)',
                maskSize: 'contain',
                maskRepeat: 'no-repeat',
                maskPosition: 'center',
              }}
            />
          )}
          {prompt.text}
        </button>
      ))}
    </div>
  );
}
