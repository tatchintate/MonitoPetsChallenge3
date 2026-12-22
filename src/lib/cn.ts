import { extendTailwindMerge } from "tailwind-merge";

/** tailwind-merge connaît nos tokens custom (index.css) pour résoudre les conflits correctement. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h1", "h2", "h3", "h4", "h5", "h6", "body-lg", "body", "body-sm"],
      radius: ["card", "banner"],
      shadow: ["card"],
    },
  },
});

/** Concatène des classes (valeurs falsy ignorées) ; en cas de conflit, la dernière classe l'emporte. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}
