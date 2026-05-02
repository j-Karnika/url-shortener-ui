"use client";

import { useState } from "react";
import { Scissors } from "lucide-react";
import { ShortenForm } from "@/components/shorten-form";
import { UrlList } from "@/components/url-list";
import type { ShortenedUrl } from "@/lib/api";

export default function Home() {
  const [urls, setUrls] = useState<ShortenedUrl[]>([]);

  const handleNewUrl = (data: ShortenedUrl) => {
    setUrls((prev) => [data, ...prev]);
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-[900px] mx-auto px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <Scissors className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">Shortcut</h1>
              <p className="text-sm text-muted-foreground">
                Create short, shareable links in seconds
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[900px] mx-auto px-6 py-8">
        <div className="flex flex-col gap-8">
          <ShortenForm onNew={handleNewUrl} />
          <UrlList urls={urls} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="max-w-[900px] mx-auto px-6 py-6">
          <p className="text-sm text-muted-foreground text-center">
            Built with simplicity in mind
          </p>
        </div>
      </footer>
    </div>
  );
}
