import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ExpertisePage } from "./pages/ExpertisePage";
import { LeadershipProjectsPage } from "./pages/LeadershipProjectsPage";
import { PublicationsPage } from "./pages/PublicationsPage";
import { MediaRecognitionPage } from "./pages/MediaRecognitionPage";
import { ContactPage } from "./pages/ContactPage";
import { GalleryPage } from "./pages/GalleryPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsPage } from "./pages/TermsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

/**
 * App – Root application shell configuring SEO HelmetProvider, accessible
 * Framer Motion reduced-motion preferences, and 9-page React Router architecture.
 */
export function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              {/* <Route path="/expertise" element={<ExpertisePage />} /> */}
              {/* <Route
                path="/leadership-projects"
                element={<LeadershipProjectsPage />}
              /> */}
              {/* <Route path="/publications" element={<PublicationsPage />} /> */}
              {/* <Route
                path="/media-recognition"
                element={<MediaRecognitionPage />}
              /> */}
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              {/* 404 fallback route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
