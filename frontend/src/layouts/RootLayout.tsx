import React from "react";
import Navbar from "../components/Navbar";
import { Toaster } from "@/components/ui/toaster";

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="w-full h-screen flex">
      <div className="w-[3%] h-full">
        <Navbar />
      </div>

      <main className="w-[97%] h-full">{children}</main>
      <Toaster />
    </div>
  );
};

export default RootLayout;
