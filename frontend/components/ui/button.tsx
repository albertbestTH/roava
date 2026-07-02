import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-forest/30",
        variant === "primary" && "bg-forest text-white shadow-soft hover:bg-[#265b43]",
        variant === "secondary" && "border border-slate/10 bg-white text-slate shadow-sm hover:bg-cream",
        variant === "ghost" && "bg-transparent text-slate hover:bg-white/70",
        className
      )}
      {...props}
    />
  );
}
