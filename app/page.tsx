"use client";
import { useState, useEffect } from "react";
import TextEditor from "@/components/TextEditor";
import DiffView from "@/components/DiffView";
import ProfileSelector from "../components/ProfileSelector";
import {
  Profile,
  loadProfiles,
  saveProfiles,
} from "@/lib/profiles";

export default function Home() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfileId, setActiveProfileId] =
    useState<Profile["id"]>("academic");
  const [aiText, setAiText] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [remaining, setRemaining] = useState<{
    minute: number;
    day: number;
  } | null>(null);
  const [viewMode, setViewMode] = useState<"clean" | "diff">("clean");

  // Load profiles from localStorage on mount
  useEffect(() => {
    setProfiles(loadProfiles());
  }, []);

  const isOverLimit = aiText.length > 5000;

  const handleProfileSave = (
    id: Profile["id"],
    sample: string
  ) => {
    const updated = profiles.map((p) =>
      p.id === id ? { ...p, sample } : p
    );
    setProfiles(updated);
    saveProfiles(updated);
  };

  const activeProfile = profiles.find(
    (p) => p.id === activeProfileId
  );

  const handleHumanize = async (): Promise<void> => {
    if (!aiText || aiText.length < 50) {
      setError("Please enter at least 50 characters to rewrite.");
      return;
    }
    if (aiText.length > 5000) {
      setError("Text is too long. Please reduce to under 5000 characters. ");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          writingSample: activeProfile?.sample ?? "",
          aiText,
        }),
      });

      const data: { 
        result?: string; 
        error?: string ;
        remaining?: { minute: number; day: number };
      } = await res.json();

      if (data.error) {
        setError(data.error);
        return;
      }

      setOutput(data.result ?? "");
      if (data.remaining) setRemaining(data.remaining);
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (): void => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white 
    px-4 py-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          WriteMyWay
        </h1>
        <p className="text-zinc-500 mt-2 text-sm">
          Rewrite AI text in your personal style
        </p>
      </div>

      {/* Profile Selector */}
      {profiles.length > 0 && (
        <ProfileSelector
          profiles={profiles}
          activeId={activeProfileId}
          onSelect={setActiveProfileId}
          onSave={handleProfileSave}
        />
      )}

      {/* Active Profile Warning */}
      {activeProfile && !activeProfile.sample && (
        <div className="max-w-5xl mx-auto mb-6">
          <p className="text-xs text-yellow-500/70 text-center">
            ⚠ No writing sample saved for{" "}
            {activeProfile.label} — output will be generic. 
          </p>
        </div>
      )}

      {/* Text Input */}
      <div className="max-w-5xl mx-auto">
        <TextEditor
          label="AI Text to Rewrite"
          value={aiText}
          onChange={setAiText}
          placeholder="Paste the AI-generated text you want 
          to humanize..."
        />
      </div>

      {/* Button */}
      <div className="max-w-5xl mx-auto mt-6 flex 
      justify-center">
        <button
          onClick={handleHumanize}
          disabled={loading || isOverLimit}
          className={`
              font-semibold px-8 py-3 rounded-full text-sm transition
              disabled:cursor-not-allowed
              ${
                isOverLimit
                  ? "bg-red-500/20 text-red-400 border border-red-500/30"
                  : "bg-white text-black hover:bg-zinc-200 disabled:opacity-50"
              }
          `}
        >
          {loading 
            ? "Rewriting..." 
            : isOverLimit
            ? "Text to long"
            : "Humanize →"
            }
        </button>
      </div>

      {remaining && (
        <p className="text-center text-xs text-zinc-600 mt-3">
          {remaining.day} rewrites remaining today
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-center text-red-400 text-sm mt-4">
          {error}
        </p>
      )}

      {/* Output */}
      {output && (
        <div className="max-w-5xl mx-auto mt-8">

          {/* Toggle */}
          <div className="flex items-center justify-center gap-1 
          mb-4 bg-zinc-900 border border-zinc-800 rounded-full 
          p-1 w-fit mx-auto">
            <button
              onClick={() => setViewMode("clean")}
              className={`text-xs px-4 py-1.5 rounded-full transition
              font-medium ${
                viewMode === "clean"
                  ? "bg-white text-black"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              Output
            </button>
            <button
              onClick={() => setViewMode("diff")}
              className={`text-xs px-4 py-1.5 rounded-full transition
              font-medium ${
                viewMode === "diff"
                  ? "bg-white text-black"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              Diff View
            </button>
          </div>

          {/* Clean Output */}
          {viewMode === "clean" && (
            <div className="bg-zinc-900 border border-zinc-700 
            rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-zinc-400">
                  Rewritten Output
                </span>
                <button
                  onClick={handleCopy}
                  className="text-xs text-zinc-400 hover:text-white 
                  border border-zinc-700 px-3 py-1 rounded-full 
                  transition"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>
              <p className="text-white text-sm leading-relaxed 
              whitespace-pre-wrap">
                {output}
              </p>
            </div>
          )}

          {/* Diff View */}
          {viewMode === "diff" && (
            <DiffView original={aiText} rewritten={output} />
          )}

        </div>
      )}

    </main>
  );
}