"use client";
import { useState } from "react";
import Header from "./components/header"
import Hero from "./components/hero"
import Packages from "./components/packages"
import Plans from "./components/plans"
import Footer from "./components/footer"
export default function Home() {
  const [showBoxes, setShowBoxes] = useState(true);
  const [count, setCount] = useState(0);

  return (

    <>
      <Header />
      <Hero />
      <Packages />
      <Plans />
      <Footer />
        
    </>

  );
}