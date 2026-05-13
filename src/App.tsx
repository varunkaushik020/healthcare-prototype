import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { MainLayout } from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import HowItWorksPage from "./pages/HowItWorksPage";
import InternationalNursesPage from "./pages/InternationalNursesPage";
import HospitalPortalPage from "./pages/HospitalPortalPage";
import CompliancePage from "./pages/CompliancePage";
import LanguagesPage from "./pages/LanguagesPage";
import MobileAppPage from "./pages/MobileAppPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import HirePage from "./pages/HirePage";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="how-it-works" element={<HowItWorksPage />} />
            <Route path="international-nurses" element={<InternationalNursesPage />} />
            <Route path="hospital-portal" element={<HospitalPortalPage />} />
            <Route path="compliance" element={<CompliancePage />} />
            <Route path="languages" element={<LanguagesPage />} />
            <Route path="mobile-app" element={<MobileAppPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="hire" element={<HirePage />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}
