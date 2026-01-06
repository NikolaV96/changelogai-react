import { format } from "date-fns";
import { ReadOnlyEditor } from "./ReadOnlyEditor";
import { ChangelogItemProps } from "../types";

export function ChangelogItem({
  changelog,
  dateFormat = "MMMM d, yyyy",
  showTimelineDot = true,
  className,
}: ChangelogItemProps) {
  return (
    <div className={`changelogai-item ${className || ""}`}>
      {showTimelineDot && <div className="changelogai-timeline-dot" />}

      <div className="changelogai-card">
        <div className="changelogai-card-header">
          <span className="changelogai-version">{changelog.version}</span>
          <span className="changelogai-date">
            {format(new Date(changelog.publishedAt), dateFormat)}
          </span>
        </div>

        <div className="changelogai-content">
          <ReadOnlyEditor content={changelog.content || ""} />
        </div>
      </div>
    </div>
  );
}
