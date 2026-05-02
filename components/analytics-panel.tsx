"use client";

import { X, Clock, Globe, Monitor } from "lucide-react";
import type { AnalyticsData } from "@/lib/api";

interface AnalyticsPanelProps {
  data: AnalyticsData;
  onClose: () => void;
}

export function AnalyticsPanel({ data, onClose }: AnalyticsPanelProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Analytics</h3>
          <p className="text-sm text-muted-foreground mt-1 break-all line-clamp-1">
            {data.original_url}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Close analytics"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Total Clicks Stat */}
      <div className="bg-secondary rounded-lg p-6 mb-6">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-1">
          Total Clicks
        </p>
        <p className="text-4xl font-bold text-foreground">{data.total_clicks}</p>
      </div>

      {/* Recent Clicks */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-4">Recent Clicks</h4>

        {data.recent_clicks.length === 0 ? (
          <div className="text-center py-8 bg-secondary rounded-lg">
            <p className="text-muted-foreground">No clicks yet</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {data.recent_clicks.map((click, i) => (
              <div
                key={i}
                className="bg-secondary rounded-lg p-4 hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-2 text-sm text-foreground mb-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{click.timestamp}</span>
                </div>
                <div className="flex flex-col gap-1.5 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="w-3.5 h-3.5" />
                    <span className="truncate">
                      {click.referrer || "Direct"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Monitor className="w-3.5 h-3.5" />
                    <span className="truncate text-xs">{click.user_agent}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
