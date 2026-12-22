import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { PhotoUploadCard } from "../components/PhotoUploadCard";

export function TryOnStudioPage() {
  const [searchParams] = useSearchParams();
  const selectedFind = searchParams.get("garment")?.slice(0, 120) ?? "";
  const [personPhoto, setPersonPhoto] = useState<File | null>(null);
  const [garmentPhoto, setGarmentPhoto] = useState<File | null>(null);
  const [garmentName, setGarmentName] = useState(selectedFind);
  const [hasConsent, setHasConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState(
    "Choose both photos and confirm you have permission to use them.",
  );

  function choosePhoto(file: File | null, setPhoto: (file: File | null) => void) {
    if (!file) {
      setPhoto(null);
      setHasConsent(false);
      setResultUrl(null);
      return true;
    }

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setStatusMessage("Please choose a JPG or PNG image.");
      return false;
    }

    if (file.size > 4 * 1024 * 1024) {
      setStatusMessage("Each image must be 4 MB or smaller.");
      return false;
    }

    setPhoto(file);
    setHasConsent(false);
    setResultUrl(null);
    setStatusMessage("Photo selected in this browser. It will be sent when you submit.");
    return true;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;
    if (!personPhoto || !garmentPhoto) {
      setStatusMessage("Please choose both photos before continuing.");
      return;
    }

    if (!hasConsent) {
      setStatusMessage("Please confirm you are an adult and have permission to use both photos.");
      return;
    }

    const formData = new FormData();
    formData.append("personImage", personPhoto);
    formData.append("garmentImage", garmentPhoto);
    formData.append("garmentTitle", garmentName);
    formData.append("consent", String(hasConsent));

    setIsSubmitting(true);
    setStatusMessage("Starting your preview. Keep this page open while Clothsy processes it.");

    try {
      const response = await fetch("/api/try-on", {
        method: "POST",
        body: formData,
      });
      const data: { jobId?: unknown; error?: unknown } = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.error === "string" ? data.error : "The try-on request failed.",
        );
      }
      if (typeof data.jobId !== "string") {
        throw new Error("The server did not return a try-on status ID.");
      }

      while (true) {
        await new Promise<void>((resolve) => window.setTimeout(resolve, 3000));
        const statusResponse = await fetch(
          `/api/try-on/${encodeURIComponent(data.jobId)}`,
        );
        const statusData: {
          status?: unknown;
          resultUrl?: unknown;
          error?: unknown;
        } = await statusResponse.json();

        if (!statusResponse.ok) {
          throw new Error(
            typeof statusData.error === "string"
              ? statusData.error
              : "The try-on status check failed.",
          );
        }
        if (statusData.status === "pending") {
          setStatusMessage("Clothsy is still creating your preview...");
          continue;
        }
        if (
          statusData.status === "success" &&
          typeof statusData.resultUrl === "string"
        ) {
          setResultUrl(statusData.resultUrl);
          setStatusMessage("Your AI-generated try-on is ready.");
          break;
        }
        throw new Error(
          typeof statusData.error === "string"
            ? statusData.error
            : "Clothsy could not complete this try-on.",
        );
      }
    } catch (error) {
      setStatusMessage(
        error instanceof TypeError
          ? "Could not reach the server. Make sure the server is running."
          : error instanceof Error
            ? error.message
            : "The try-on could not be completed.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
        TRY-ON STUDIO
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
        Start with two photos.
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[#748076]">
        For best results, use a clear, full-body photo of one adult facing the
        camera, plus a clear photo showing one garment.
      </p>
      <p className="mt-4 max-w-xl rounded-xl border border-clothloop-sand bg-clothloop-surface/80 px-4 py-3 text-sm leading-6 text-[#617064]">
        Your photos are sent to Clothsy for processing only after you submit.
        This demo doesn’t save them to a ClothLoop account, and the result link
        is temporary.
      </p>
      {selectedFind && (
        <p className="mt-4 max-w-xl rounded-xl bg-[#edf1e8] px-4 py-3 text-sm leading-6 text-[#526c57]">
          You chose <strong>{selectedFind}</strong> as inspiration. Upload a
          clear photo of that formalwear piece to try it on.
        </p>
      )}

      <form
        className="mt-8 max-w-3xl"
        onSubmit={handleSubmit}
        aria-busy={isSubmitting}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <PhotoUploadCard
            id="person-photo"
            title="Your photo"
            file={personPhoto}
            onSelect={(file) => choosePhoto(file, setPersonPhoto)}
          />
          <PhotoUploadCard
            id="garment-photo"
            title="Garment photo"
            file={garmentPhoto}
            onSelect={(file) => choosePhoto(file, setGarmentPhoto)}
          />
        </div>

        <label
          className="mt-6 block text-sm font-medium text-[#304936]"
          htmlFor="garment-name"
        >
          Garment name <span className="font-normal text-[#89938a]">(optional)</span>
        </label>
        <input
          className="mt-2 h-11 w-full rounded-xl border border-clothloop-sand bg-clothloop-surface px-4 text-sm outline-none transition placeholder:text-[#a0a9a0] focus:border-clothloop-sage focus:ring-2 focus:ring-clothloop-sage/20"
          id="garment-name"
          maxLength={120}
          placeholder="For example, a linen jacket"
          value={garmentName}
          onChange={(event) => setGarmentName(event.target.value)}
        />

        <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#5e6d61]">
          <input
            className="mt-1 size-4 accent-clothloop-forest"
            type="checkbox"
            checked={hasConsent}
            onChange={(event) => setHasConsent(event.target.checked)}
          />
          <span>
            I am 18 or older, have permission to use both photos, and agree to
            send them to Clothsy to generate this preview.
          </span>
        </label>

        <button
          className="mt-6 rounded-full bg-clothloop-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-clothloop-forest-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clothloop-forest disabled:cursor-wait disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting && (
            <span
              className="mr-2 inline-block size-4 animate-spin rounded-full border-2 border-white/40 border-t-white align-[-3px]"
              aria-hidden="true"
            />
          )}
          {isSubmitting ? "Creating preview..." : "See it on me"}
        </button>
        <p className="mt-4 text-sm text-[#68796c]" aria-live="polite" role="status">
          {statusMessage}
        </p>
      </form>

      {resultUrl && (
        <section className="mt-10 max-w-3xl rounded-2xl border border-clothloop-sand bg-clothloop-surface p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl">Your try-on</h2>
            <span className="rounded-full bg-[#e6ede1] px-3 py-1 text-xs text-[#496c50]">
              AI-generated
            </span>
          </div>
          <img
            className="max-h-[720px] w-full rounded-xl bg-[#f7f8f3] object-contain"
            src={resultUrl}
            alt={`AI-generated try-on${garmentName ? ` of ${garmentName}` : ""}`}
          />
          <p className="mt-3 text-xs leading-5 text-[#748076]">
            This is an AI visualization, not a guarantee of fit, color, or
            fabric. The result link is temporary and isn’t saved to a ClothLoop
            account.{" "}
            <a
              className="font-medium text-[#496c50] underline underline-offset-2 hover:text-[#294a38]"
              href={resultUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open image in a new tab
            </a>
          </p>
        </section>
      )}
    </main>
  );
}
