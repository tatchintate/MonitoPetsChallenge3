import frame1 from "../assets/img/Frame1.webp";
import frame2 from "../assets/img/Frame2.webp";
import frame3 from "../assets/img/Frame3.webp";
import type { Article } from "./types";

export const articles: Article[] = [
  {
    id: "what-is-a-pomeranian",
    title: "What is a Pomeranian? How to Identify Pomeranian Dogs",
    excerpt:
      "The Pomeranian, also known as the Pomeranian (Pom dog), is always in the top of the cutest pets. Not only that, the small, lovely, smart, friendly, and skillful circus dog breed.",
    image: frame1,
  },
  {
    id: "dog-diet",
    title: "Dog Diet You Need To Know",
    excerpt:
      "Dividing a dog's diet may seem simple at first, but there are some rules you should know so that your dog can easily absorb the nutrients in the diet. For those who are just starting to raise dogs, especially puppies, it can be difficult.",
    image: frame2,
  },
  {
    id: "why-dogs-bite",
    title: "Why Dogs Bite and Destroy Furniture and How to Prevent It Effectively",
    excerpt:
      "Dog bites are common during development. However, no one wants to see their furniture or important items being bitten by a dog.",
    image: frame3,
  },
];
