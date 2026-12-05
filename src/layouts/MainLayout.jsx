import { useEffect } from "react";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import AOS from "aos";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

const MainLayout = () => {
  const { pathname } = useLocation();
  const navigation = useNavigation();

  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 60, easing: "ease-out-cubic" });
  }, []);

  // Scroll to top and refresh AOS on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.refresh();
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{navigation.state === "loading" ? <Loader /> : <Outlet />}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
