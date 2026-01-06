import { useEffect, useState } from "react";
import { fetchChangelogs } from "@changelogai/core";
import { ChangelogItem } from "./ChangelogItem";
import { Changelog, ChangelogListProps } from "../types";

interface FetchResult {
  changelogs?: Changelog[];
  error?: string;
}

function DefaultLoading() {
  return (
    <div className="changelogai-loading">
      {[1, 2, 3].map((i) => (
        <div key={i} className="changelogai-skeleton-card">
          <div className="changelogai-skeleton-header">
            <div className="changelogai-skeleton changelogai-skeleton-version" />
            <div className="changelogai-skeleton changelogai-skeleton-date" />
          </div>
          <div className="changelogai-skeleton changelogai-skeleton-line" />
          <div className="changelogai-skeleton changelogai-skeleton-line changelogai-skeleton-line-medium" />
          <div className="changelogai-skeleton changelogai-skeleton-line changelogai-skeleton-line-short" />
        </div>
      ))}
    </div>
  );
}

function DefaultError({ message }: { message: string }) {
  return (
    <div className="changelogai-error">
      <div className="changelogai-error-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <div className="changelogai-error-content">
        <h4 className="changelogai-error-title">Error</h4>
        <p className="changelogai-error-message">{message}</p>
      </div>
    </div>
  );
}

function DefaultEmpty() {
  return (
    <div className="changelogai-empty">
      <p>No changelogs published yet.</p>
    </div>
  );
}

export function ChangelogList({
  className,
  loadingComponent,
  errorComponent,
  emptyComponent,
  showTimeline = true,
  dateFormat = "MMMM d, yyyy",
  onLoad,
  onError,
}: ChangelogListProps) {
  const [changelogs, setChangelogs] = useState<Changelog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadChangelogs() {
      try {
        const result = (await fetchChangelogs()) as FetchResult;

        if (result.error) {
          setError(result.error);
          onError?.(result.error);
        } else if (result.changelogs) {
          setChangelogs(result.changelogs);
          onLoad?.(result.changelogs);
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Something went wrong";
        setError(errorMessage);
        onError?.(errorMessage);
      } finally {
        setLoading(false);
      }
    }

    loadChangelogs();
  }, [onLoad, onError]);

  if (loading) {
    return <>{loadingComponent || <DefaultLoading />}</>;
  }

  if (error) {
    return (
      <>{errorComponent ? errorComponent(error) : <DefaultError message={error} />}</>
    );
  }

  if (changelogs.length === 0) {
    return <>{emptyComponent || <DefaultEmpty />}</>;
  }

  return (
    <div
      className={`changelogai-container ${showTimeline ? "changelogai-with-timeline" : ""} ${className || ""}`}
    >
      {showTimeline && <div className="changelogai-timeline-line" />}

      <div className="changelogai-list">
        {changelogs.map((changelog, index) => (
          <ChangelogItem
            key={index}
            changelog={changelog}
            dateFormat={dateFormat}
            showTimelineDot={showTimeline}
          />
        ))}
      </div>
    </div>
  );
}
