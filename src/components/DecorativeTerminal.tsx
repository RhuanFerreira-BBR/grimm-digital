interface DecorativeTerminalProps {
  title?: string;
  command: string;
  output?: string;
  prompt: string;
  compact?: boolean;
  className?: string;
}

export function DecorativeTerminal({
  title,
  command,
  output,
  prompt,
  compact = false,
  className = '',
}: DecorativeTerminalProps) {
  return (
    <div
      className={`bg-surface-soft border border-hairline rounded-sm overflow-hidden ${className}`}
      aria-label="Terminal"
    >
      {!compact && title && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-hairline bg-surface-raised">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-hairline" />
            <span className="w-2.5 h-2.5 rounded-full bg-hairline" />
            <span className="w-2.5 h-2.5 rounded-full bg-hairline" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted">
            {title}
          </span>
        </div>
      )}
      <div className="p-4 font-mono text-[13px] leading-relaxed flex flex-col gap-1.5">
        <p className="text-bone">
          <span className="text-candle mr-1.5">$</span>
          <span>{command}</span>
        </p>
        {output && (
          <p className="text-bone-muted">
            <span className="text-candle mr-1.5">✓</span>
            <span>{output}</span>
          </p>
        )}
        <p className="text-bone flex items-center gap-1.5">
          {!compact && <span className="text-candle">$</span>}
          <span className={compact ? 'text-bone-muted' : 'text-bone'}>{prompt}</span>
          <span className="inline-block w-2 h-4 bg-candle candle-cursor" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
