import React from "react";

const ErrorBoundry = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>;
};

export default ErrorBoundry;
