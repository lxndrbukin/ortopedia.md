import type { JSX } from "react";

type AlertProps = {
  className: string;
  icon: string;
  message: string;
};

export default function Alert({
  className,
  icon,
  message,
}: AlertProps): JSX.Element {
  return (
    <div role="alert" className={`alert ${className}`}>
      <i className={icon}></i>
      <span>{message}</span>
    </div>
  );
}
