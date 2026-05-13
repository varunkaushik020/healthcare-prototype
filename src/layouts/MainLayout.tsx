import { Outlet } from "react-router-dom";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { MobileCtaBar } from "../components/layout/MobileCtaBar";
import { ScrollToTop } from "../components/ScrollToTop";

export function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <div className="page-shell">
        <main id="main">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <MobileCtaBar />
    </>
  );
}
