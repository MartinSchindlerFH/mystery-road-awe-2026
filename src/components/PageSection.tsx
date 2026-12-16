import { ReactNode, useEffect } from "react";

type PageSectionProps = {
  title: string;
  children: ReactNode;
};

export function PageSection({ title, children }: PageSectionProps) {
  useEffect(() => {
    document.title = `${title} – Project ReMotion (React)`;
  }, [title]);

  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
