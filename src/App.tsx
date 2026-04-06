import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import SiteLayout from "@/components/SiteLayout.tsx";
import GalleryPage from "@/pages/GalleryPage.tsx";
import HomePage from "@/pages/HomePage.tsx";
import MenuPage from "@/pages/MenuPage.tsx";
import StoryPage from "@/pages/StoryPage.tsx";
import VisitPage from "@/pages/VisitPage.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/visit" element={<VisitPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
