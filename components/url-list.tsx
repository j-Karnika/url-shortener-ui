"use client";

import { useState } from "react";
import { Link2Off } from "lucide-react";
import { getAnalytics, type ShortenedUrl, type AnalyticsData } from "@/lib/api";
import { UrlCard } from "./url-card";
import { AnalyticsPanel } from "./analytics-panel";

interface UrlListProps {
  urls: ShortenedUrl[];
}

export function UrlList({ urls }: UrlListProps) {
  const [selectedAnalytics, setSelectedAnalytics] = useState<AnalyticsData | null>(null);
  const [loadingCode, setLoadingCode] = useState<string | null>(null);
  const [analyticsError, setAnalyticsError] = useState("");

  const handleViewAnalytics = async (code: string) => {
    try {
      setLoadingCode(code);
      setAnalyticsError("");
      const data = await getAnalytics(code);
      setSelectedAnalytics(data);
    } catch {
      setAnalyticsError("Failed to fetch analytics. Please try again.");
    } finally {
      setLoadingCode(null);
    }
  };

  if (urls.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-12 text-center">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary mx-auto mb-4">
          <Link2Off className="w-6 h-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">No links yet</h3>
        <p className="text-sm text-muted-foreground">
          Create your first short link to get started
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* URL List */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground">Your Links</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {urls.length} {urls.length === 1 ? "link" : "links"} created
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {urls.map((url, index) => (
            <UrlCard
              key={index}
              url={url}
              onViewAnalytics={handleViewAnalytics}
              isLoadingAnalytics={loadingCode === url.short_code}
            />
          ))}
        </div>

        {analyticsError && (
          <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
            <p className="text-sm text-destructive">{analyticsError}</p>
          </div>
        )}
      </div>

      {/* Analytics Panel */}
      {selectedAnalytics && (
        <AnalyticsPanel
          data={selectedAnalytics}
          onClose={() => setSelectedAnalytics(null)}
        />
      )}
    </div>
  );
}
