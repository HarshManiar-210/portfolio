import React from "react";

type Props = {
  className: string;
};

const Youtube = (props: Props) => {
  return (
    <svg
      className={props.className}
      width="29"
      height="28"
      viewBox="0 0 29 28"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M27.1 7.2c-.3-1.2-1.2-2.1-2.4-2.4C22.1 4.3 14.5 4.3 14.5 4.3s-7.6 0-10.2.5c-1.2.3-2.1 1.2-2.4 2.4C1.4 9.8 1.4 14 1.4 14s0 4.2.5 6.8c.3 1.2 1.2 2.1 2.4 2.4 2.6.5 10.2.5 10.2.5s7.6 0 10.2-.5c1.2-.3 2.1-1.2 2.4-2.4.5-2.6.5-6.8.5-6.8s0-4.2-.5-6.8zm-15 9.8V10l7.2 3-7.2 4z" />
    </svg>
  );
};

export default Youtube;
