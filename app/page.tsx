'use client';

import Link from "next/link";
import Image from "next/image";

import Header from "@/components/header";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Hero from "@/components/hero";



/*
import Header from "@/components_CSS/header";
import Footer from "@/components_CSS/footer";
import Navigation from "@/components_CSS/navigation";
import Hero from "@/components_CSS/hero";
*/

export default function LandingPage() {
  return (
    <div>
      <Header />
      <Navigation />
      <Hero />     

      <Footer />
    </div>
  );
}
