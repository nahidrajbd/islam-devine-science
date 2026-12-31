import { useLocation } from "react-router-dom";
import SEO from "./SEO";
import { NOT_FOUND_META, PAGE_META } from "@/lib/page-meta";

const RouteSEO = () => {
  const { pathname } = useLocation();
  const meta = PAGE_META[pathname.replace(/\/+$/, "") || "/"] ?? NOT_FOUND_META;
  return <SEO title={meta.title} description={meta.description} />;
};

export default RouteSEO;
