interface TextEditorProps {
  label: string;
  value: string;
  onChange?: (val: string) => void;
  placeholder: string;
  readOnly?: boolean;
  maxChars?: number;
}

export default function TextEditor({
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
  maxChars = 5000,
}: TextEditorProps) {
  const count = value.length;
  const percentage = (count / maxChars) * 100;

  const isWarning = percentage >= 80 && percentage < 100;
  const isOver = count > maxChars;

  const counterColor = isOver
    ? "text-red-400"
    : isWarning
    ? "text-yellow-400"
    : "text-zinc-600";

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm font-medium text-gray-400">
        {label}
      </label>

      {/* Textarea with dynamic border */}
      <textarea
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`
          w-full bg-zinc-900 text-white border rounded-xl 
          p-4 text-sm resize-none focus:outline-none 
          placeholder:text-zinc-600 transition-colors
          min-h-40 md:min-h-60
          ${
            isOver
              ? "border-red-500/50 focus:border-red-400"
              : isWarning
              ? "border-yellow-500/50 focus:border-yellow-400"
              : "border-zinc-700 focus:border-zinc-500"
          }
        `}
      />

      {/* Bottom row */}
      <div className="flex items-center justify-between">

        {/* Warning message */}
        <div className="text-xs">
          {isOver ? (
            <span className="text-red-400">
              Text too long — remove{" "}
              {count - maxChars} characters to continue
            </span>
          ) : isWarning ? (
            <span className="text-yellow-400">
              Approaching limit
            </span>
          ) : (
            <span className="text-transparent select-none">
              {/* placeholder to keep layout stable */}
              &nbsp;
            </span>
          )}
        </div>

        {/* Character counter */}
        <div className={`text-xs tabular-nums ${counterColor}`}>
          {count.toLocaleString()} / {maxChars.toLocaleString()}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 w-full bg-zinc-800 rounded-full 
      overflow-hidden -mt-1">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isOver
              ? "bg-red-500"
              : isWarning
              ? "bg-yellow-400"
              : "bg-zinc-600"
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}