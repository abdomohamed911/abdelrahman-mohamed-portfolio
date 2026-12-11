import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Index from "@/pages/Index";

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/customers" element={<Navigate to="/#about" replace />} />
      <Route path="/projects" element={<Navigate to="/#projects" replace />} />
      <Route path="/contact" element={<Navigate to="/#contact" replace />} />
      <Route path="*" element={<Index />} />
    </Routes>
  </BrowserRouter>
);

export default App;
