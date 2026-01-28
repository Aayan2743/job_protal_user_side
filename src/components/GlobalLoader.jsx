// src/components/GlobalLoader.jsx
import React from "react";
import { useLoading } from "../context/LoadingContext";
import Preloader from "./preloader";

const GlobalLoader = () => {
  const { loading } = useLoading();
  if (!loading) return null;
  return <Preloader />;
};

export default GlobalLoader;
