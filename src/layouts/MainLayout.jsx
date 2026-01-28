import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import Gotop from "../components/gotop";

export default function MainLayout() {
  const handleMobile = () => {
    const getMobile = document.querySelector(".menu-mobile-popup");
    if (!getMobile) return;
    getMobile.classList.toggle("modal-menu--open");
  };

  return (
    <>
      <Header handleMobile={handleMobile} />
      <Outlet /> {/* 👈 this renders the current route (Home, Jobs, etc.) */}
      <Footer />
      <Gotop />
    </>
  );
}
