import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Invoice from "./pages/Invoice";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/**
 * The public site is a single scrolling page. `/about` and `/projects` used to
 * be their own routes and are now sections on it, so both redirect to their
 * anchor rather than 404 — old links, search results and the printed material
 * that carries them keep working.
 */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider delayDuration={200}>
      <Toaster />
      <Sonner
        position="top-right"
        toastOptions={{ className: "border border-accent-blue/20", duration: 4000 }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<Index />} />
          <Route path="/projects" element={<Index />} />
          <Route path="/services" element={<Index />} />
          <Route path="/contact" element={<Index />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
