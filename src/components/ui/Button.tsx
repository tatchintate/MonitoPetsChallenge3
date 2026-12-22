import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { cn } from "../../lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "lg" | "sm" | "icon";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  children?: ReactNode;
}

type AsRouterLink = BaseProps & Omit<LinkProps, "className" | "children"> & { href?: never };
type AsAnchor = BaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string; to?: never };
type AsButton = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { to?: never; href?: never };

export type ButtonProps = AsRouterLink | AsAnchor | AsButton;

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-neutral-00 hover:bg-primary-60 active:bg-primary-80 disabled:bg-neutral-20 disabled:text-neutral-40",
  outline:
    "border-[1.5px] border-primary text-primary hover:bg-primary/5 active:bg-primary/10 disabled:border-neutral-20 disabled:text-neutral-40",
  ghost: "text-primary hover:bg-primary/5 active:bg-primary/10 disabled:text-neutral-40",
};

const sizes: Record<Size, string> = {
  lg: "h-12 px-7 text-body-lg font-medium",
  sm: "h-10 px-5 text-body",
  icon: "size-10",
};

/**
 * Bouton du design system : plein, outline ou fantôme (icône).
 * Rendu en <Link> si `to` est fourni, en <a> si `href`, sinon en <button>.
 */
export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "lg", iconLeft, iconRight, className, children, ...rest } = props;

  const classes = cn(
    "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap select-none",
    "transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97]",
    "disabled:cursor-not-allowed disabled:active:scale-100",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {iconLeft}
      {children}
      {iconRight && (
        <span className="inline-flex transition-transform duration-200 group-hover/btn:translate-x-0.5">{iconRight}</span>
      )}
    </>
  );

  if ("to" in rest && rest.to !== undefined) {
    return (
      <Link {...(rest as LinkProps)} className={classes}>
        {content}
      </Link>
    );
  }
  if ("href" in rest && rest.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={classes}>
        {content}
      </a>
    );
  }
  const { type = "button", ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} {...buttonRest} className={classes}>
      {content}
    </button>
  );
}
