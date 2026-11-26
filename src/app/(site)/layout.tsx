import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

/**
 * Layout for every page except the homepage: the normal sticky header above the content,
 * and the global footer at the bottom.
 * The homepage renders its own header, because on desktop the header is part of the
 * hero and zooms away with it in the scroll animation.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
