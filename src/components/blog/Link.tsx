import cx from "classnames";
import { AnchorHTMLAttributes } from "react";

export function Link(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...props}
      className={cx(
        props.className,
        "text-accent-2 font-bold hover:underline",
      )}
    />
  );
}
