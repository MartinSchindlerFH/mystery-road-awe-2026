import { ReactNode } from "react";

type LoadableProps = {
  loading: boolean;
  errorMessage: string | null;
  children?: ReactNode;
};

export function Loadable({
  loading,
  errorMessage,
  children,
}: LoadableProps): ReactNode {
  if (errorMessage === "") errorMessage = null;
  if (loading)
    return (
      <div className="loading-overlay">
        <div className="loading-box">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  if (errorMessage) return <div className="warning-banner">{errorMessage}</div>;
  return children;
}

type MultiLoadableProps = {
  loadings: boolean[];
  errorMessages: (string | null)[];
  children?: ReactNode;
};

export function MultiLoadable({
  loadings,
  errorMessages,
  children,
}: MultiLoadableProps): ReactNode {
  return Loadable({
    loading: loadings.some((x) => x),
    errorMessage: errorMessages.filter((x) => x).join(", "),
    children: children,
  });
}
