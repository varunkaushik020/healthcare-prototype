import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

export function Button({ variant = "primary", className = "", children, type = "button", ...rest }: Props) {
  const v = styles[`btn_${variant}`] ?? styles.btn_primary;
  return (
    <button type={type} className={`${styles.btn} ${v} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
