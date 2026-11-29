import Footer from "@/components/footer";
import SiteShell from "@/components/site-shell";

export default function PublicLayout({ children }) {
  return <SiteShell footer={<Footer />}>{children}</SiteShell>;
}