import { Newspaper, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewsImpact({ articles }) {
    const hasArticles = articles && articles.length > 0;

    return (
        <Card
            className="border-border rounded-none bg-card dashboard-card h-full"
            data-testid="news-impact-widget"
        >
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <Newspaper className="h-4 w-4 text-[#007AFF]" />
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        News Impact
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                {hasArticles ? (
                    <div className="h-[320px] px-6 pb-6 overflow-y-auto">
                        <div className="space-y-3">
                            {articles.map((article, i) => (
                                <a
                                    key={i}
                                    href={article.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block border border-border p-3 hover:border-foreground/30 transition-colors group"
                                    data-testid={`news-article-${i}`}
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium leading-tight line-clamp-2 group-hover:text-foreground transition-colors">
                                                {article.title}
                                            </p>
                                            {article.description && (
                                                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                                    {article.description}
                                                </p>
                                            )}
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="text-xs font-mono text-muted-foreground">
                                                    {article.source}
                                                </span>
                                                {article.published_at && (
                                                    <span className="text-xs font-mono text-muted-foreground">
                                                        {formatTime(article.published_at)}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <ExternalLink className="h-3 w-3 text-muted-foreground shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="px-6 pb-6">
                        <p className="text-sm text-muted-foreground" data-testid="news-empty">
                            No news data available
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

function formatTime(dateStr) {
    try {
        const d = new Date(dateStr);
        const now = new Date();
        const diff = Math.floor((now - d) / 1000 / 60);
        if (diff < 60) return `${diff}m ago`;
        if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
        return `${Math.floor(diff / 1440)}d ago`;
    } catch {
        return "";
    }
}
