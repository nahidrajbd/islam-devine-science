import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppContent } from "./App";

export { NOT_FOUND_META, PAGE_META } from "./lib/page-meta";

export const render = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <AppContent />
    </StaticRouter>
  );
