import { useEffect, useState, type ChangeEvent } from "react";

type PhotoUploadCardProps = {
  id: string;
  title: string;
  file: File | null;
  onSelect: (file: File | null) => boolean;
};

export function PhotoUploadCard({
  id,
  title,
  file,
  onSelect,
}: PhotoUploadCardProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0] ?? null;
    if (onSelect(selectedFile)) {
      setPreviewUrl(selectedFile ? URL.createObjectURL(selectedFile) : null);
    }
    event.target.value = "";
  }

  function removePhoto() {
    if (onSelect(null)) setPreviewUrl(null);
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#304936]" htmlFor={id}>
        {title}
      </label>
      <label
        className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-clothloop-sand bg-clothloop-surface p-5 text-center transition hover:border-clothloop-sage hover:bg-clothloop-ivory focus-within:ring-2 focus-within:ring-clothloop-sage"
        htmlFor={id}
      >
        <input
          className="sr-only"
          id={id}
          type="file"
          accept="image/png,image/jpeg"
          onChange={handleChange}
        />
        {previewUrl ? (
          <img
            className="mb-3 size-24 rounded-xl object-cover"
            src={previewUrl}
            alt={`Selected ${title.toLowerCase()}`}
          />
        ) : (
          <span className="mb-3 grid size-12 place-items-center rounded-full bg-clothloop-sage/20 text-2xl text-clothloop-forest">
            +
          </span>
        )}
        <span className="max-w-full truncate text-sm font-medium text-[#304936]">
          {file ? file.name : "Choose an image"}
        </span>
        <span className="mt-1 text-xs text-[#849087]">JPG or PNG, up to 4 MB</span>
      </label>
      {file && (
        <button
          className="mt-2 text-xs text-[#68796c] underline underline-offset-2"
          type="button"
          onClick={removePhoto}
        >
          Remove photo
        </button>
      )}
    </div>
  );
}
