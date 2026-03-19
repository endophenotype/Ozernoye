import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import HuntingPage from "./pages/HuntingPage";
import HuntingDetailPage from "./pages/HuntingDetailPage";
import AccommodationPage from "./pages/AccommodationPage";
import AccommodationDetailPage from "./pages/AccommodationDetailPage";
import PricesPage from "./pages/PricesPage";
import ContactsPage from "./pages/ContactsPage";
import GalleryPage from "./pages/GalleryPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ProductsPage from "./pages/ProductsPage";
import CafePage from "./pages/CafePage";
import RentalPage from "./pages/RentalPage";
import VacanciesPage from "./pages/VacanciesPage";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/layout/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/hunting" element={<HuntingPage />} />
            <Route path="/hunting/:slug" element={<HuntingDetailPage />} />
            <Route path="/accommodation" element={<AccommodationPage />} />
            <Route path="/accommodation/:categoryId/:roomIndex" element={<AccommodationDetailPage />} />
            <Route path="/prices" element={<PricesPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/:categoryId" element={<GalleryPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/cafe" element={<CafePage />} />
            <Route path="/rental" element={<RentalPage />} />
            <Route path="/vacancies" element={<VacanciesPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
