import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/DashboardPage";
import MatchesPage from "./pages/MatchesPage";
import JobDetailPage from "./pages/JobDescriptionPage";
import Header from "./components/Header";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/matches/:jobId?" element={<MatchesPage />} />
        <Route path="/jobs/:jobId" element={<JobDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
