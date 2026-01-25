import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Menu from "../components/Menu";

export default function Global() {
  return (
    <div className="global bg-dark-bg text-main-color">
        <Navbar />
        <div className="bodyContainer flex">
          <div className="menuContainer w-60 h-[calc(100vh-148px)] overflow-y-scroll scrollbar border-r border-r-soft-bg py-1 px-5">
            <Menu />
          </div>
          <div className="contentContainer w-full py-1 px-5 h-[calc(100vh-148px)] overflow-y-scroll scrollbar">
            <Outlet />
          </div>
        </div>
        <Footer />
      </div>
  )
}
