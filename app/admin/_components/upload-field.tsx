"use client";

import { useState } from "react";
import Image from "next/image";
import {
  X,
  UploadCloud,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { UploadDropzone } from "@/lib/uploadthing";
import { cn } from "@/lib/utils";
import { Tag, iconButtonClass } from "./ui";

/**
 * UploadThing ships its own Tailwind v3 build, so every slot states its own
 * token colors, marked important so a stale default can't win the cascade.
 */
const dropzoneAppearance = {
  container:
    "!m-0 !rounded-control !border-2 !border-dashed !border-border !bg-transparent !px-4 !py-6 !text-center hover:!border-foreground",
  label: "!mt-2 !w-full !justify-center !text-base !font-semibold !text-foreground",
  allowedContent: "!text-sm !text-muted-foreground",
  button:
    "!mt-3 !inline-flex !h-11 !w-auto !items-center !rounded-control !border-2 !border-solid !border-foreground !bg-transparent !px-4 !text-base !font-semibold !text-foreground !ring-0 hover:!bg-surface-sunken after:!bg-surface-sunken",
} as const;

function dropzoneContent(isUploading: boolean, multiple: boolean) {
  return {
    uploadIcon: <UploadCloud className="mx-auto size-7 text-muted-foreground" />,
    label: isUploading
      ? "Uploading"
      : multiple
        ? "Drop images here"
        : "Drop an image here",
    button: isUploading
      ? "Uploading"
      : multiple
        ? "Choose images"
        : "Choose image",
  };
}

export function UploadField({
  label,
  name,
  endpoint,
  defaultUrl,
  hint,
  preview = "circle",
}: {
  label: string;
  name: string;
  endpoint: "imageUploader";
  defaultUrl?: string | null;
  kind?: "image";
  hint?: string;
  /** Shape of the thumbnail preview. Circle for avatars, rounded rect for covers. */
  preview?: "circle" | "rect";
}) {
  const [url, setUrl] = useState<string>(defaultUrl ?? "");
  const [isUploading, setIsUploading] = useState(false);

  // Reset when the server provides a different default (e.g. editing another row).
  const [prevDefault, setPrevDefault] = useState(defaultUrl);
  if (defaultUrl !== prevDefault) {
    setPrevDefault(defaultUrl);
    setUrl(defaultUrl ?? "");
  }

  return (
    <div className="space-y-2">
      <p className="font-semibold">{label}</p>
      <input type="hidden" name={name} value={url} />

      <div className="space-y-4">
        {url && (
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "relative shrink-0 overflow-hidden bg-surface-sunken",
                preview === "circle"
                  ? "size-16 rounded-full"
                  : "h-16 w-24 rounded-picture",
              )}
            >
              <Image
                src={url}
                alt={`${label} preview`}
                fill
                className="object-cover"
              />
            </div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 flex-1 truncate underline underline-offset-4"
            >
              Open the current image
            </a>
            <button
              type="button"
              onClick={() => setUrl("")}
              className={iconButtonClass}
              aria-label={`Remove ${label}`}
              disabled={isUploading}
            >
              <X className="size-4" />
            </button>
          </div>
        )}

        <UploadDropzone
          endpoint={endpoint}
          config={{ mode: "auto" }}
          appearance={dropzoneAppearance}
          content={dropzoneContent(isUploading, false)}
          onUploadBegin={() => setIsUploading(true)}
          onClientUploadComplete={(res) => {
            const uploaded = res?.[0]?.serverData?.url ?? res?.[0]?.ufsUrl;
            if (uploaded) {
              setUrl(uploaded);
              toast.success(`${label} uploaded`);
            }
            setIsUploading(false);
          }}
          onUploadError={(e: Error) => {
            setIsUploading(false);
            toast.error(`Upload failed: ${e.message}`);
          }}
          disabled={isUploading}
        />
      </div>
      {hint && <p className="max-w-[60ch] text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}

/**
 * Ordered gallery uploader. Posts the URLs as a JSON array under `name`; the
 * first entry is the cover, so order is editable in place rather than through
 * a separate "cover" field.
 */
export function MultiUploadField({
  label,
  name,
  endpoint,
  defaultUrls,
  hint,
}: {
  label: string;
  name: string;
  endpoint: "imageUploader";
  defaultUrls?: string[] | null;
  hint?: string;
}) {
  const [urls, setUrls] = useState<string[]>(defaultUrls ?? []);
  const [isUploading, setIsUploading] = useState(false);

  // Reset when the server provides a different default (e.g. editing another row).
  const serialisedDefault = JSON.stringify(defaultUrls ?? []);
  const [prevDefault, setPrevDefault] = useState(serialisedDefault);
  if (serialisedDefault !== prevDefault) {
    setPrevDefault(serialisedDefault);
    setUrls(defaultUrls ?? []);
  }

  function move(from: number, to: number) {
    if (to < 0 || to >= urls.length) return;
    setUrls((current) => {
      const next = [...current];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  }

  return (
    <div className="space-y-2">
      <p className="font-semibold">{label}</p>
      <input type="hidden" name={name} value={JSON.stringify(urls)} />

      <div className="space-y-4">
        {urls.length > 0 && (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {urls.map((url, i) => (
              <li
                key={url}
                className="min-w-0"
              >
                <div className="site-shot relative aspect-[15/8] w-full overflow-hidden">
                  <Image
                    src={url}
                    alt={`${label} ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 320px, 100vw"
                    className="object-cover object-top"
                  />
                  {i === 0 && (
                    <span className="absolute left-2 top-2">
                      <Tag>Cover</Tag>
                    </span>
                  )}
                </div>
                <div className="flex items-center flex-wrap justify-between gap-1 pt-1">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => move(i, i - 1)}
                      disabled={i === 0 || isUploading}
                      className={iconButtonClass}
                      aria-label={`Move ${label} ${i + 1} earlier`}
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(i, i + 1)}
                      disabled={i === urls.length - 1 || isUploading}
                      className={iconButtonClass}
                      aria-label={`Move ${label} ${i + 1} later`}
                    >
                      <ArrowRight className="size-4" />
                    </button>
                    {i !== 0 && (
                      <button
                        type="button"
                        onClick={() => move(i, 0)}
                        disabled={isUploading}
                        className="min-h-10 rounded-control px-2 text-sm font-semibold hover:bg-surface-sunken"
                      >
                        Make cover
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setUrls((current) => current.filter((u) => u !== url))
                    }
                    disabled={isUploading}
                    className={iconButtonClass}
                    aria-label={`Remove ${label} ${i + 1}`}
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <UploadDropzone
          endpoint={endpoint}
          config={{ mode: "auto" }}
          appearance={dropzoneAppearance}
          content={dropzoneContent(isUploading, true)}
          onUploadBegin={() => setIsUploading(true)}
          onClientUploadComplete={(res) => {
            const uploaded = (res ?? [])
              .map((file) => file.serverData?.url ?? file.ufsUrl)
              .filter((u): u is string => Boolean(u));
            if (uploaded.length > 0) {
              // Dedupe: re-uploading the same file returns the same URL, and a
              // duplicate would break the list keys.
              setUrls((current) => [
                ...current,
                ...uploaded.filter((u) => !current.includes(u)),
              ]);
              toast.success(
                uploaded.length === 1
                  ? "Image uploaded"
                  : `${uploaded.length} images uploaded`,
              );
            }
            setIsUploading(false);
          }}
          onUploadError={(e: Error) => {
            setIsUploading(false);
            toast.error(`Upload failed: ${e.message}`);
          }}
          disabled={isUploading}
        />
      </div>
      {hint && <p className="max-w-[60ch] text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}
