import type { HTMLAttributes, ReactNode } from "react";
import styles from "./CardGlass.module.css";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  glow?: boolean;
};

export function CardGlass({ children, className = "", glow = false, ...rest }: Props) {
  return (
    <div className={`${styles.card} ${glow ? styles.card_glow : ""} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
