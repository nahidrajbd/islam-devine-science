import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import RouteSEO from "./components/RouteSEO";
import Index from "./pages/Index";
import About from "./pages/About";
import DiscoverIslam from "./pages/DiscoverIslam";
import IslamScience from "./pages/IslamScience";
import ProphetMuhammad from "./pages/ProphetMuhammad";
import DivineForces from "./pages/DivineForces";
import Sciences from "./pages/Sciences";
import SocialSciences from "./pages/SocialSciences";
import DivineLove from "./pages/DivineLove";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Everything except the router, so the build-time prerender can wrap the same
// tree in a StaticRouter.
export const AppContent = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <RouteSEO />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/discover-islam" element={<DiscoverIslam />} />
        <Route path="/islam-science" element={<IslamScience />} />
        <Route path="/prophet-muhammad" element={<ProphetMuhammad />} />
        <Route path="/divine-forces" element={<DivineForces />} />
        <Route path="/sciences" element={<Sciences />} />
        <Route path="/social-sciences" element={<SocialSciences />} />
        <Route path="/divine-love" element={<DivineLove />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
