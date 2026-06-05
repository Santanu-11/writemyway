import { useState } from "react";
import { Profile } from "@/lib/profiles";

interface ProfileSelectorProps {
  profiles: Profile[];
  activeId: string;
  onSelect: (id: Profile["id"]) => void;
  onSave: (id: Profile["id"], sample: string) => void;
}

export default function ProfileSelector({
  profiles,
  activeId,
  onSelect,
  onSave,
}: ProfileSelectorProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftSample, setDraftSample] = useState("");

  const handleEdit = (profile: Profile) => {
    setEditingId(profile.id);
    setDraftSample(profile.sample);
  };

  const handleSave = (id: Profile["id"]) => {
    onSave(id, draftSample);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setDraftSample("");
  };

  return (
    <div className="max-w-5xl mx-auto mb-8">
      <p className="text-sm text-zinc-500 mb-3">
        Select a writing profile
      </p>

      
      {/* Profile Cards — scroll on mobile, grid on desktop */}
      <div className="flex gap-3 overflow-x-auto pb-2 
      md:grid md:grid-cols-3 md:overflow-visible">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            onClick={() => onSelect(profile.id)}
            className={`
              relative cursor-pointer rounded-xl border p-4
              transition-all duration-150
              min-w-40 md:min-w-0 shrink-0 md:shrink
              ${
                activeId === profile.id
                  ? "border-white bg-zinc-800"
                  : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"
              }
            `}
          >
            {/* Profile Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`
                  w-6 h-6 rounded-md ${profile.color}
                  flex items-center justify-center
                  text-white text-xs font-bold shrink-0
                `}>
                  {profile.label[0]}
                </div>
                <span className="text-sm font-medium text-white">
                  {profile.label}
                </span>
              </div>

              {/* Edit Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(profile);
                }}
                className="text-xs text-zinc-500 hover:text-white
                transition px-2 py-0.5 rounded-full border
                border-zinc-700 hover:border-zinc-500 ml-2 shrink-0"
              >
                {profile.sample ? "Edit" : "Add"}
              </button>
            </div>

            {/* Sample Preview — hidden on mobile */}
            <p className="hidden md:block text-xs text-zinc-600 
            line-clamp-2">
              {profile.sample ? profile.sample : "No sample saved yet"}
            </p>

            {/* Active Indicator */}
            {activeId === profile.id && (
              <div className="absolute top-3 right-3 w-2 h-2
              rounded-full bg-white" />
            )}
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingId && (
        <div className="fixed inset-0 bg-black/70 z-50 flex
        items-center justify-center px-4">
          <div className="bg-zinc-900 border border-zinc-700
          rounded-2xl p-6 w-full max-w-lg">

            {/* Modal Header with badge */}
            <div className="flex items-center gap-2 mb-1">
              <div className={`
                w-6 h-6 rounded-md shrink-0
                ${profiles.find((p) => p.id === editingId)?.color}
                flex items-center justify-center
                text-white text-xs font-bold
              `}>
                {profiles.find((p) => p.id === editingId)?.label[0]}
              </div>
              <h3 className="text-white font-semibold">
                {profiles.find((p) => p.id === editingId)?.label} Profile
              </h3>
            </div>

            <p className="text-zinc-500 text-xs mb-4">
              Paste a sample of your own writing in this style.
              The more natural your sample, the better the output.
            </p>

            <textarea
              value={draftSample}
              onChange={(e) => setDraftSample(e.target.value)}
              placeholder={
                profiles.find((p) => p.id === editingId)?.placeholder
              }
              rows={6}
              className="w-full bg-zinc-800 text-white border
              border-zinc-700 rounded-xl p-4 text-sm resize-none
              focus:outline-none focus:border-zinc-500
              placeholder:text-zinc-600 mb-4"
            />

            <div className="flex gap-3 justify-end">
              <button
                onClick={handleCancel}
                className="text-sm text-zinc-400 hover:text-white
                transition px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSave(editingId as Profile["id"])}
                className="text-sm bg-white text-black font-medium
                px-5 py-2 rounded-full hover:bg-zinc-200 transition"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}