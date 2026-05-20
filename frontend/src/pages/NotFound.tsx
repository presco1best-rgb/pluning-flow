import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Droplet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DrainSpiral } from "@/components/effects/DrainSpiral";

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen grid place-items-center bg-secondary px-6">
      <div className="text-center max-w-md">
        <DrainSpiral>
          <div className="w-20 h-20 mx-auto rounded-3xl gradient-orange grid place-items-center shadow-orange">
            <Droplet className="w-10 h-10 text-white" />
          </div>
        </DrainSpiral>
        <h1 className="mt-8 text-7xl font-extrabold">404</h1>
        <p className="mt-2 text-2xl font-bold text-foreground">Broken pipe</p>
        <p className="mt-3 text-muted-foreground">
          That page sprung a leak and got washed away. Let's get you back on dry land.
        </p>
        <Button asChild variant="hero" size="lg" className="mt-8">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
