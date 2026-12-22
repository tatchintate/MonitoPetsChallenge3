import { articles } from "../../data/articles";
import ArticleCard from "../ui/ArticleCard";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

export default function KnowledgeSection() {
  return (
    <Section eyebrow="You already know ?" title="Useful Pet Knowledge" action={{ label: "View more", to: "/blog" }}>
      <div className="grid gap-5 md:grid-cols-3">
        {articles.map((article, index) => (
          <Reveal key={article.id} delay={index * 0.08}>
            <ArticleCard article={article} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
