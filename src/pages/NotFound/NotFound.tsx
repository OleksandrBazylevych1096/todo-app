import { Link } from "react-router";

import { routePaths } from "@/shared/config/routePaths";
import { Button } from "@/shared/ui/button";

export function NotFoundPage() {
  return (
    <section className="mx-auto grid max-w-xl gap-4">
      <div className="grid gap-2">
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground">The route does not exist.</p>
      </div>

      <div>
        <Button asChild>
          <Link to={routePaths.home}>Back home</Link>
        </Button>
      </div>
    </section>
  );
}
