import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ROUTE_PATHS } from "@/lib/index";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Browse from "@/pages/Browse";
import MyList from "@/pages/MyList";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path={ROUTE_PATHS.HOME} element={<Home />} />
              <Route path={ROUTE_PATHS.BROWSE} element={<Browse />} />
              <Route path={ROUTE_PATHS.MY_LIST} element={<MyList />} />
              
              {/* Redirect category specific routes to Browse for demo purposes */}
              <Route path={ROUTE_PATHS.MOVIES} element={<Browse />} />
              <Route path={ROUTE_PATHS.SERIES} element={<Browse />} />
              <Route path={ROUTE_PATHS.SEARCH} element={<Browse />} />
              
              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to={ROUTE_PATHS.HOME} replace />} />
            </Routes>
          </Layout>
        </HashRouter>
        <Toaster />
        <Sonner position="top-right" expand={false} richColors />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
