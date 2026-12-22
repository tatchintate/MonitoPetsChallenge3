import type { Article } from "../../data/types";
import { cn } from "../../lib/cn";
import Badge from "./Badge";

interface ArticleCardProps {
  article: Article;
  className?: string;
}

/** Carte d'article du blog « Useful pet knowledge ». */
export default function ArticleCard({ article, className }: ArticleCardProps) {
  return (
    <article className={cn("group flex h-full flex-col gap-4 rounded-card bg-neutral-00 p-2 shadow-card", className)}>
      <div className="aspect-[364/240] overflow-hidden rounded-[0.625rem] bg-neutral-10">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-2.5 px-2 pb-3">
        <Badge variant="info">Pet knowledge</Badge>
        <h3 className="text-h6 font-bold text-neutral-100">{article.title}</h3>
        <p className="line-clamp-3 text-body text-neutral-80">{article.excerpt}</p>
      </div>
    </article>
  );
}
