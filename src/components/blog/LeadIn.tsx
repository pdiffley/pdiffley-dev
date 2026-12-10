import { HTMLAttributes } from "react";
import cx from "classnames";

export function LeadIn({
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={cx("text-accent-1 underline", props.className)}
    >
      <span className="text-neutral-1 text-lg font-bold">{children}</span>
    </span>
  );
}
