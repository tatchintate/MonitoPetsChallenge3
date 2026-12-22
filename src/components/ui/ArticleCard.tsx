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
    <article className={cn("group flex h-full flex-col gap-4 rounded-card bg-neutral-00 p-2 shadow-card transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-8px_rgb(0_52_89/0.18)]", className)}>
      <div className="aspect-[364/240] overflow-hidden rounded-[0.625rem] bg-neutral-10">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <div className="flex flex-col gap-2.5 px-2 pb-3">
        <Badge variant="info">Pet knowledge</Badge>
        <h3 className="text-h6 font-bold text-neutral-100 transition-colors group-hover:text-primary">{article.title}</h3>
        <p className="line-clamp-3 text-body text-neutral-80">{article.excerpt}</p>
      </div>
    </article>
  );
}
