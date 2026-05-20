import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WaterFlowTransition } from "./effects/WaterFlowTransition";
import { BubbleCursor } from "./effects/BubbleCursor";
import { FloatingButtons } from "./FloatingButtons";
import { ScrollToTop } from "./ScrollToTop";

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <BubbleCursor />
      <Header />
      <main className="flex-1 pt-20">
        <WaterFlowTransition>
          <Outlet />
        </WaterFlowTransition>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};
