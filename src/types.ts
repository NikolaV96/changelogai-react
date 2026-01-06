export interface Changelog {
  version: string;
  content: string | null;
  richContent: string | null;
  publishedAt: string;
  title?: string;
}

export interface ChangelogListProps {
  /**
   * Custom class name for the container
   */
  className?: string;
  /**
   * Custom loading component
   */
  loadingComponent?: React.ReactNode;
  /**
   * Custom error component
   */
  errorComponent?: (error: string) => React.ReactNode;
  /**
   * Custom empty state component
   */
  emptyComponent?: React.ReactNode;
  /**
   * Whether to show the timeline decoration
   * @default true
   */
  showTimeline?: boolean;
  /**
   * Date format string (date-fns format)
   * @default "MMMM d, yyyy"
   */
  dateFormat?: string;
  /**
   * Callback when changelogs are loaded
   */
  onLoad?: (changelogs: Changelog[]) => void;
  /**
   * Callback when an error occurs
   */
  onError?: (error: string) => void;
}

export interface ChangelogItemProps {
  changelog: Changelog;
  /**
   * Date format string (date-fns format)
   * @default "MMMM d, yyyy"
   */
  dateFormat?: string;
  /**
   * Whether to show the timeline dot
   * @default true
   */
  showTimelineDot?: boolean;
  /**
   * Custom class name for the item
   */
  className?: string;
}

export interface ReadOnlyEditorProps {
  /**
   * The TipTap JSON or HTML content to render
   */
  content: string;
  /**
   * Custom class name for the editor
   */
  className?: string;
}
