import { ViewTransition } from "react";

/** Her rota değişiminde sayfa içeriği perde gibi açılır; yön, Link'in transitionTypes değerinden gelir. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "sayfa-ileri-gir", "nav-back": "sayfa-geri-gir", default: "sayfa-gir" }}
      exit={{ "nav-forward": "sayfa-ileri-cik", "nav-back": "sayfa-geri-cik", default: "sayfa-cik" }}
      default="none"
    >
      <div className="sayfa-kabuk">{children}</div>
    </ViewTransition>
  );
}
