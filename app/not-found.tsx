import Link from "next/link";
import { DashFoot, DashTop } from "@/components/dashboard-shell";

export default function NotFound() {
  return (
    <div className="ds">
      <a className="ds-skip" href="#main">Skip to content</a>
      <DashTop name="Real estate analyzer" tagline="Gross yield and payback" />
      <main id="main" tabIndex={-1} className="ds-main">
        <h1>Page not found</h1>
        <p>This page does not exist.</p>
        <p><Link className="ds-back" href="/">Back to the analyzer</Link></p>
      </main>
      <DashFoot source="https://github.com/bookchaowalit-website/realestate-real-estate-analyzer-web" />
    </div>
  );
}
