import { diffWords } from "diff";

interface DiffViewProps {
  original: string;
  rewritten: string;
}

export default function DiffView({ original, rewritten }: DiffViewProps) {
  const changes = diffWords(original, rewritten);

  // Calculate change stats
  const added = changes.filter((c) => c.added).length;
  const removed = changes.filter((c) => c.removed).length;
  const totalChanges = added + removed;

  return (
    <div className="max-w-5xl mx-auto mt-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-zinc-400">
          Changes
        </span>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-green-500">
            +{added} added
          </span>
          <span className="text-red-400">
            -{removed} removed
          </span>
          <span className="text-zinc-600">
            {totalChanges} total changes
          </span>
        </div>
      </div>

      {/* Side by Side Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Original — left side */}
        <div className="bg-zinc-900 border border-zinc-800 
        rounded-xl p-5 overflow-y-auto max-h-96">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <span className="text-xs text-zinc-500 font-medium">
              Original
            </span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-300">
            {changes.map((part, i) => {
              if (part.added) return null;
              if (part.removed) {
                return (
                  <mark
                    key={i}
                    className="bg-red-500/20 text-red-300 
                    rounded px-0.5 mx-0.5 not-italic"
                  >
                    {part.value}
                  </mark>
                );
              }
              return (
                <span key={i} className="text-zinc-300">
                  {part.value}
                </span>
              );
            })}
          </p>
        </div>

        {/* Rewritten — right side */}
        <div className="bg-zinc-900 border border-zinc-700 
        rounded-xl p-5 overflow-y-auto max-h-96">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-xs text-zinc-500 font-medium">
              Rewritten
            </span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-300">
            {changes.map((part, i) => {
              if (part.removed) return null;
              if (part.added) {
                return (
                  <mark
                    key={i}
                    className="bg-green-500/20 text-green-300 
                    rounded px-0.5 mx-0.5 not-italic"
                  >
                    {part.value}
                  </mark>
                );
              }
              return (
                <span key={i} className="text-zinc-300">
                  {part.value}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}