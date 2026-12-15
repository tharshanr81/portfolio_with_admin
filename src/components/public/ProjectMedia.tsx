"use client";

import React, { useState, type ReactNode } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { getProjectThumbnail, type ProjectThumbnail } from "@/lib/project-media";

type ProjectMediaProps = {
  thumbnail?: string | null;
  title: string;
  className?: string;
  onOpen?: () => void;
  fallback?: ReactNode;
};

export function ProjectMedia({ thumbnail, ...props }: ProjectMediaProps) {
  const media = getProjectThumbnail(thumbnail);
  if (!media) return <>{props.fallback}</>;
  return <MediaContent key={media.src} media={media} {...props} />;
}

function MediaContent({
  media,
  title,
  className = "",
  onOpen,
  fallback,
}: Omit<ProjectMediaProps, "thumbnail"> & { media: ProjectThumbnail }) {
  const [failed, setFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  if (failed) return <>{fallback}</>;

  const showPoster = media.kind === "video" && Boolean(onOpen && media.poster && !posterFailed);
  const content = (
    <>
      {media.kind === "image" || showPoster ? (
        // Admin-managed URLs can be local files or external hosts. Load them directly.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={showPoster ? media.poster : media.src}
          alt={onOpen ? "" : `${title} project preview`}
          className="project-media-asset"
          loading="lazy"
          decoding="async"
          onError={() => showPoster ? setPosterFailed(true) : setFailed(true)}
        />
      ) : (
        <video
          src={media.src}
          className="project-media-asset"
          poster={posterFailed ? undefined : media.poster}
          controls={!onOpen}
          preload={onOpen ? "metadata" : "none"}
          aria-label={`${title} project video`}
          aria-hidden={onOpen ? true : undefined}
          playsInline
          onError={() => setFailed(true)}
        />
      )}
      {onOpen && (
        <>
          {media.kind === "video" && (
            <span className="project-media-play" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
          )}
          <span className="project-media-caption" aria-hidden="true">
            <span>{media.kind === "video" ? "View project video" : "View case study"}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </span>
        </>
      )}
    </>
  );

  if (onOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${title} case study`}
        className={`portfolio-project-preview project-media-frame block w-full text-left ${className}`}
      >
        {content}
      </button>
    );
  }

  return <div className={`project-media-frame ${className}`}>{content}</div>;
}
