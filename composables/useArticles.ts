import { useState } from "nuxt/app";
import { $fetch } from "ofetch";

interface ArticleSource {
  id: string | null;
  name: string | null;
}

export interface ArticleItem {
  url: string;
  title: string;
  author: string;
  source: ArticleSource;
  content: string | null;
  urlToImage: string | null;
  description: string | null;
  publishedAt: string;
}

interface ArticleResponse {
  status: string;
  articles: ArticleItem[];
}

const fallbackArticles: ArticleItem[] = [
  {
    url: "https://www.cbsnews.com/news/trump-documents-case-dismissed-by-federal-judge/",
    title: "Trump documents case dismissed by federal judge - CBS News",
    author: "Melissa Quinn, Robert Legare",
    source: { id: "cbs-news", name: "CBS News" },
    content:
      "Washington — The federal judge overseeing the case alleging former President Donald Trump mishandled sensitive government documents after leaving the White House has dismissed the charges against him… [+4740 chars]",
    urlToImage:
      "https://assets3.cbsnewsstatic.com/hub/i/r/2024/07/09/96b60d8a-dac7-4c5c-b845-4da28b6a6ed1/thumbnail/1200x630/0252d4de885cde12b5bb817a2734218c/cbsn-fusion-project-2025-platform-could-signal-first-trump-moves-if-elected-thumbnail.jpg?v=bc37a4cad39dacb7e4b48f11b71f691b",
    description:
      "U.S. District Judge Aileen Cannon granted Trump's bid to dismiss the indictment.",
    publishedAt: "2024-07-15T14:35:59Z",
  },
  {
    url: "https://variety.com/2024/tv/news/stranger-things-season-5-first-look-millie-bobby-brown-new-cast-1236071959/",
    title:
      "Stranger Things Season 5 First Look: Nostalgic, Slimy Behind-the-Scenes Footage Reveals New Cast Members - Variety",
    author: "Adam B. Vary",
    source: { id: null, name: "Variety" },
    content:
      "Its the beginning of the end for Stranger Things. Netflix unveiled the first look at the fifth and final season of its blockbuster sci-fi adventure series on Monday, with a behind-the-scenes vide… [+2547 chars]",
    urlToImage: "https://variety.com/wp-content/uploads/2024/07/stranger-things-5.jpg?w=1000&h=563&crop=1",
    description:
      "Netflix unveiled a first look at the final season of Stranger Things with a behind-the-scenes video that includes three new actors.",
    publishedAt: "2024-08-15T14:00:00Z",
  },
  {
    url: "https://www.cbssports.com/mlb/news/2024-mlb-draft-top-10-players-still-available-on-day-2-including-an-sec-speedster-with-power/",
    title:
      "2024 MLB Draft: Top 10 players still available on Day 2, including an SEC speedster with power - CBS Sports",
    author: "",
    source: { id: null, name: "CBS Sports" },
    content:
      "Major League Baseballs amateur draft got underway on Sunday night. The Cleveland Guardians kicked off the three-day, 20-round event by selecting Oregon State second baseman Travis Bazzana with the f… [+5866 chars]",
    urlToImage:
      "https://sportshub.cbsistatic.com/i/r/2024/07/15/039ff119-f23c-4ad6-857f-af716d375854/thumbnail/1200x675/fdf73e291e6ee8206e2c0520a7fb8b4d/jordan-getty.png",
    description: "The draft continues Monday with Rounds 3-10",
    publishedAt: "2024-07-15T13:38:00Z",
  },
  {
    url: "https://www.anandtech.com/show/21469/amd-details-ryzen-ai-300-series-for-mobile-strix-point-with-rdna-35-igpu-xdna-2-npu",
    title:
      "The AMD Zen 5 Microarcitecure: Powering Ryzen AI 300 Series For Mobile and Ryzen 9000 for Desktop - AnandTech",
    author: "Gavin Bonshor",
    source: { id: null, name: "AnandTech" },
    content:
      "Back at Computex 2024, AMD unveiled their highly anticipated Zen 5 CPU microarchitecture during AMD CEO Dr. Lisa Sus opening keynote. AMD announced not one but two new client platforms that will uti… [+16298 chars]",
    urlToImage:
      "https://images.anandtech.com/doci/21469/AMD%20Ryzen%20AI%20300%20Die%20Shot_678x452.jpg",
    description: null,
    publishedAt: "2024-07-15T13:01:30Z",
  },
  {
    url: "https://news.google.com/rss/articles/CBMidWh0dHBzOi8vd3d3LnRoZWd1YXJkaWFuLmNvbS93b3JsZC9hcnRpY2xlLzIwMjQvanVsLzE1L2tlbnlhLXBvbGljZS1kdW1wZWQtYm9kaWVzLWNhc2Utc3VzcGVjdC1jb25mZXNzZWQtdG8tNDItbXVyZGVyc9IBdWh0dHBzOi8vYW1wLnRoZWd1YXJkaWFuLmNvbS93b3JsZC9hcnRpY2xlLzIwMjQvanVsLzE1L2tlbnlhLXBvbGljZS1kdW1wZWQtYm9kaWVzLWNhc2Utc3VzcGVjdC1jb25mZXNzZWQtdG8tNDItbXVyZGVycw?oc=5",
    title:
      "Kenyan police say suspected serial killer has confessed to murdering 42 women - The Guardian",
    author: "The Guardian",
    source: { id: "google-news", name: "Google News" },
    content: null,
    urlToImage: null,
    description: null,
    publishedAt: "2024-07-15T12:58:00Z",
  },
  {
    url: "https://news.google.com/rss/articles/CBMicWh0dHBzOi8vd3d3LmZveHdlYXRoZXIuY29tL3dlYXRoZXItbmV3cy9jaGljYWdvLW1pbHdhdWtlZS1zZXZlcmUtd2VhdGhlci1yZXB1YmxpY2FuLW5hdGlvbmFsLWNvbnZlbnRpb24tanVseS0yMDI00gF1aHR0cHM6Ly93d3cuZm94d2VhdGhlci5jb20vd2VhdGhlci1uZXdzL2NoaWNhZ28tbWlsd2F1a2VlLXNldmVyZS13ZWF0aGVyLXJlcHVibGljYW4tbmF0aW9uYWwtY29udmVudGlvbi1qdWx5LTIwMjQuYW1w?oc=5",
    title:
      "Chicago, Milwaukee among 32 million under severe weather threat as damaging storms slice across Midwest - Fox Weather",
    author: "Fox Weather",
    source: { id: "google-news", name: "Google News" },
    content: null,
    urlToImage: null,
    description: null,
    publishedAt: "2025-07-15T12:43:00Z",
  },
  {
    url: "https://www.washingtonpost.com/weather/2024/07/15/dc-forecast-excessive-heat-warning/",
    title:
      "D.C.-area forecast: Oppressively hot today and tomorrow, with triple digit highs - The Washington Post",
    author: "Jason Samenow",
    source: { id: "the-washington-post", name: "The Washington Post" },
    content:
      "Excessive-heat warning from 11 a.m. to 8 p.m. A somewhat subjective rating of the days weather, on a scale of 0 to 10.",
    urlToImage:
      "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/HTGXPKIW3BGVHN3MYD54FRFJWY.jfif&w=1440",
    description: "An excessive heat warning is in effect for heat indexes up to 105 to 110.",
    publishedAt: "2024-07-15T12:34:04Z",
  },
  {
    url: "https://www.foxnews.com/sports/copa-america-chaos-should-never-have-taken-place-miami-dade-officials-say",
    title:
      "Copa America chaos should never have taken place, Miami-Dade officials say - Fox News",
    author: "Ryan Gaydos",
    source: { id: "fox-news", name: "Fox News" },
    content:
      "A chaotic scene at Hard Rock Stadium at the Copa America final between Argentina and Colombia was met with criticism from Miami-Dade County officials.",
    urlToImage: "https://static.foxnews.com/foxnews.com/content/uploads/2024/07/Copa-incident3.jpg",
    description:
      "A chaotic scene at Hard Rock Stadium at the Copa America final between Argentina and Colombia was met with criticism from Miami-Dade County officials.",
    publishedAt: "2024-07-15T12:30:00Z",
  },
];

const normalizeArticle = (article: Partial<ArticleItem>): ArticleItem => ({
  url: article.url || "#",
  title: article.title || "Untitled article",
  author: article.author?.trim() || "Penulis tidak diketahui",
  source: {
    id: article.source?.id || null,
    name: article.source?.name || "Redaksi Mandiri",
  },
  content: article.content || null,
  urlToImage: article.urlToImage || null,
  description: article.description || null,
  publishedAt: article.publishedAt || new Date(0).toISOString(),
});

export const useArticles = () => {
  const articles = useState<ArticleItem[]>("articles", () =>
    fallbackArticles.map(normalizeArticle),
  );
  const loading = useState<boolean>("articles-loading", () => false);
  const error = useState<string>("articles-error", () => "");

  const fetchArticles = async () => {
    loading.value = true;
    error.value = "";

    try {
      const response = await $fetch<ArticleResponse>("https://api.npoint.io/749e4cc46af7d03db38a");
      articles.value = (response.articles || fallbackArticles).map(normalizeArticle);
    } catch (fetchError) {
      console.error(fetchError);
      articles.value = fallbackArticles.map(normalizeArticle);
      error.value = "Endpoint tidak dapat diakses, jadi aplikasi memakai data cadangan lokal.";
    } finally {
      loading.value = false;
    }
  };

  return { articles, loading, error, fetchArticles };
};
