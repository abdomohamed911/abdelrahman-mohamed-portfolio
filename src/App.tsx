import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Index from "@/pages/Index";
import { Customers, ProjectsPage, ContactPage, Fullscreen } from "@/pages/Pages";




const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Index />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
      <Route path="/fullscreen" element={<Fullscreen />} />
    </Routes>
  </BrowserRouter>
);

export default App;
