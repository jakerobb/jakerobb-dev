import React from "react";

type CardProps = {
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  horizontal?: boolean
};

export default function Card({title, subtitle, children, className = "", horizontal = false}: CardProps) {
  // When horizontal, automatically wrap each child in a vertical stack (image above label)
  const content = horizontal ? (
    <div className={`flex flex-wrap justify-center gap-4 ${className}`}>
      {Array.from(React.Children.toArray(children)).map((child, idx) => (
        <div key={idx} className="flex flex-col items-center">
          {child}
        </div>
      ))}
    </div>
  ) : (
    <div>{children}</div>
  );

  return (
    <div
      className={`rounded-xl border bg-sky-50/50 border-sky-100 shadow-lg p-6 ${className}`}
    >
      {title && (<h3 className="text-2xl font-semibold text-slate-900 mb-3 pb-2 border-sky-200/60">
        {title}
      </h3>)}
      {
        subtitle &&
        (
          <p className="text-md pb-4">{subtitle}</p>
        )
      }
      {content}
    </div>
  );
}
