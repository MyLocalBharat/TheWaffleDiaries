"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { StoreProvider } from "@/context/StoreContext";
import { CartProvider } from "@/context/CartContext";
import { UIProvider } from "@/context/UIContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { PageLoader } from "@/components/layout/PageLoader";
import { Navbar } from "@/components/navigation/Navbar";
import { StickyCartBar } from "@/components/navigation/StickyCartBar";
import { Footer } from "@/components/footer/Footer";
import { SearchModal } from "@/components/common/SearchModal";
import { ComingSoonModal } from "@/components/common/ComingSoonModal";
import { ToastContainer } from "@/components/common/ToastContainer";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <CartProvider>
          <UIProvider>
            <div className="flex min-h-screen flex-col">
              <PageLoader />
              <AnnouncementBar />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <StickyCartBar />
              <SearchModal />
              <ComingSoonModal />
              <ToastContainer />
            </div>
          </UIProvider>
        </CartProvider>
      </StoreProvider>
    </MotionConfig>
  );
}
