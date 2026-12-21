import type { ReactNode } from "react";

type Props = {
  title: string;
  media?: ReactNode;
  children: ReactNode;
  mediaSide?: "left" | "right";
};

export default function SectionCard({
  title,
  media,
  children,
  mediaSide = "left",
}: Props) {
  return (
  <section className="w-full min-w-0 rounded bg-foreground p-4 drop-shadow sm:p-6">
    <h2 className="mb-6 text-center text-[20px] font-bold text-primary-foreground">
      {title}
    </h2>

    <div
      className={`flex min-w-0 flex-col items-center gap-6 md:gap-8 ${
        mediaSide === "right" ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      {media && (
        <>
          <div className="max-w-full shrink-0">{media}</div>
          <div className="h-px w-full bg-gray-100 md:h-auto md:w-px md:self-stretch" />
        </>
      )}
      <div className="min-w-0 flex-1 space-y-3 text-center wrap-anywhere">
        {children}
      </div>
    </div>
  </section>
  );
}