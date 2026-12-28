
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import WhyChooseUs from "./components/WhyChooseUs";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

// Public Pages
import Windows from "./pages/Windows";
import Doors from "./pages/Doors";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import Projects from "./pages/Projects";

// Admin Pages
import Admin from "./pages/Admin";
import AdminEnquiries from "./pages/AdminEnquiries";
import AdminQuotes from "./pages/AdminQuotes";
import AdminCustomers from "./pages/AdminCustomers";
import AdminSettings from "./pages/AdminSettings";
import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignup";

// Homepage

import { Helmet } from "react-helmet-async";

function Home() {
    return (
        <>
            <Helmet>
                <title>Le-Casa Deuce | Premium uPVC Windows & Doors in Jammu</title>

                <meta
                    name="description"
                    content="Discover premium uPVC windows and doors at Le-Casa Deuce. Explore modern designs, quality products and reliable solutions across Jammu & Kashmir."
                />

                <meta
                    property="og:title"
                    content="Le-Casa Deuce | Premium uPVC Windows & Doors"
                />

                <meta
                    property="og:description"
                    content="Explore premium uPVC windows and doors in Jammu & Kashmir."
                />

            </Helmet>

            <div>
                <Hero />
                <ProductsSection />
                <WhyChooseUs />
                <AboutSection />
                <ContactSection />
            </div>
        </>
    );
}


function App() {
    return (
        <HelmetProvider>
            <BrowserRouter>
                <Routes>

                    {/* Public Website Routes */}
                    <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
                    <Route path="/products/windows" element={<><Navbar /><Windows /><Footer /></>} />
                    <Route path="/products/doors" element={<><Navbar /><Doors /><Footer /></>} />
                    <Route path="/products" element={<><Navbar /><Products /><Footer /></>} />
                    <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
                    <Route path="/contact" element={<><Navbar /><Contact /><Footer /></>} />
                    <Route path="/quote" element={<><Navbar /><Quote /><Footer /></>} />
                    <Route path="/projects" element={<><Navbar /><Projects /><Footer /></>} />

                    {/* Admin Authentication Routes */}
                    <Route path="/admin/signup" element={<AdminSignup />} />
                    <Route path="/admin/login" element={<AdminLogin />} />

                    {/* Protected Admin Routes */}
                    <Route element={<ProtectedAdminRoute />}>
                        <Route path="/admin" element={<Admin />} />
                        <Route path="/admin/enquiries" element={<AdminEnquiries />} />
                        <Route path="/admin/quotes" element={<AdminQuotes />} />
                        <Route path="/admin/customers" element={<AdminCustomers />} />
                        <Route path="/admin/settings" element={<AdminSettings />} />
                    </Route>

                </Routes>
            </BrowserRouter>
        </HelmetProvider>
    );
}

export default App;
