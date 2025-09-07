import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold mb-4">404</h1>
          <p className="text-lg text-foreground/70 mb-6">This page doesn’t exist yet.</p>
          <a href={import.meta.env.BASE_URL} className="inline-flex rounded-lg bg-primary px-5 py-3 text-white">Go Home</a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
