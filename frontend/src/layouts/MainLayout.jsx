import { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/common/navbar";

const Footer = lazy(() => import("../components/common/footer"));

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <Outlet />
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
};

export default MainLayout;
