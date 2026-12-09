import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BackToTopButton } from "./BackToTopButton";

/**
 * Layout — Global application shell providing WCAG skip-to-content navigation,
 * fixed top header, semantic <main> landmark, multi-column footer, and back-to-top button.
 */
export function Layout({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="page-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <BackToTopButton />
    </>
  );
}
