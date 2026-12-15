import PlacesPage from "./pages/Places/PlacesPage";
import HomePage from "./pages/HomePage/HomePage";
import Navbar from "./components/Navbar";
import ContactPage from "./pages/ContactPage";
import PlaceDetailsPage from "./pages/PlaceDetailsPage";
import AdminPlacesPage from "./pages/admin/AdminPlacesPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import StoriesPage from "./pages/Stories/StoriesPage";
import AboutPage from "./pages/About/AboutPage";
import AuthPage from "./pages/auth/AuthPage";
import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/places" element={<PlacesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/places/:id" element={<PlaceDetailsPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<AuthPage key="login" initialMode="login" />} />
          <Route path="/register" element={<AuthPage key="register" initialMode="register" />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/places"
            element={
              <ProtectedAdminRoute>
                <AdminPlacesPage />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
