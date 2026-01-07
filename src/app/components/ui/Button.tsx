type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", ...props }: Props) {
  return (
    <button
      {...props}
      className={`btn ${variant === "secondary" ? "secondary" : ""}`}
    />
  );
}
