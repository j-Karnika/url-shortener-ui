"use client";

import { useState } from "react";
import { Copy, Check, BarChart3, ExternalLink } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import type { ShortenedUrl } from "@/lib/api";

interface UrlCardProps {
  url: ShortenedUrl;
  onViewAnalytics: (code: string) => void;
  isLoadingAnalytics: boolean;
}

export function UrlCard({ url, onViewAnalytics, isLoadingAnalytics }: UrlCardProps) {
  const [copied, setCopied] = useState(false);
  console.log("Rendering UrlCard for:", url); // Debug log
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url.short_url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently fail
    }
  };

  return (
    <div className="group bg-card border border-border rounded-xl p-5 transition-all hover:border-primary/30 hover:shadow-sm">
      <div className="flex flex-col gap-3">
        {/* Short URL */}
        <div className="flex items-start justify-between gap-3">
          <a
            href={url.short_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary font-medium hover:text-accent transition-colors break-all"
          >
            {url.short_url}
            <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        {/* Original URL */}
        <p className="text-sm text-muted-foreground break-all line-clamp-2">
          {url.original_url}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-primary" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            onClick={() => onViewAnalytics(url.short_code)}
            disabled={isLoadingAnalytics}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium border border-border text-foreground hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoadingAnalytics ? (
              <>
                <Spinner className="w-3.5 h-3.5" />
                <span>Loading...</span>
              </>
            ) : (
              <>
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Analytics</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
