interface TextEditorProps {
  label: string;
  value: string;
  onChange?: (val: string) => void;
  placeholder: string;
  readOnly?: boolean;
}

export default function TextEditor({
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
}: TextEditorProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm font-medium text-gray-400">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        //rows={6}
        className="w-full bg-zinc-900 text-white border 
        border-zinc-700 rounded-xl p-4 text-sm resize-none
        focus:outline-none focus:border-zinc-500
        placeholder:text-zinc-600 min-h-40 md:min-h-60"
      />
      <span className="text-xs text-zinc-600 text-right">
        {value.length} characters
      </span>
    </div>
  );
}