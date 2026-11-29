import { notFound } from "next/navigation";

// Catches every unknown URL so it gets the public layout (Navbar + Footer)
export default function CatchAllPage() {
  notFound();
}