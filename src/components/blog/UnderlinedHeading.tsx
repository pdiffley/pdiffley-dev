import { HTMLAttributes } from "react";
import cx from "classnames";
import { Heading2 } from "./Heading2";

export function UnderlinedHeading({
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <div
      {...props}
      className={cx(props.className, "text-accent-1 underline")}
    >
      <Heading2 className="text-neutral-1">{children}</Heading2>
    </div>
  );
}
