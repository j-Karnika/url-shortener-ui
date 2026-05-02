const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface ShortenedUrl {
  short_url: string;
  short_code: string;
  original_url: string;
}

export interface ClickData {
  timestamp: string;
  referrer: string | null;
  user_agent: string;
}

export interface AnalyticsData {
  original_url: string;
  total_clicks: number;
  recent_clicks: ClickData[];
}

export const shortenUrl = async (original_url: string): Promise<ShortenedUrl> => {
  const res = await fetch(`${BASE_URL}/shorten`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ original_url }),
  });

  if (!res.ok) throw new Error("Failed to shorten URL");
  return res.json();
};

export const getAnalytics = async (code: string): Promise<AnalyticsData> => {
  const res = await fetch(`${BASE_URL}/analytics/${code}`);

  if (!res.ok) throw new Error("Failed to fetch analytics");
  return res.json();
};
