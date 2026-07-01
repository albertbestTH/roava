import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition",
        variant === "primary" && "bg-forest text-white shadow-soft hover:bg-[#265b43]",
        variant === "secondary" && "bg-white/90 text-slate shadow-soft hover:bg-white",
        variant === "ghost" && "bg-transparent text-slate hover:bg-white/70",
        className
      )}
      {...props}
    />
  );
}
