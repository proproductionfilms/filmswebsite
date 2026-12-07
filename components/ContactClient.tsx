"use client";

import * as React from "react";
import TopHeader from "@/components/TopHeader";
import ContactWithGlobe from "@/components/ui/contact-with-globe";
import Footer from "@/components/Footer";

export default function ContactClient() {
  return (
    <main className="relative min-h-screen w-full flex flex-col justify-between overflow-x-clip bg-transparent">
      <TopHeader />
      <h1 className="sr-only">
        Contact Pro Production Films — Corporate Films &amp; Event Production Studio in Bengaluru
      </h1>
      <div className="relative z-10 w-full pt-[82px] sm:pt-[110px] md:pt-[135px] pb-12 sm:pb-16 flex-1 flex items-center justify-center">
        <ContactWithGlobe />
      </div>
      <Footer />
    </main>
  );
}
