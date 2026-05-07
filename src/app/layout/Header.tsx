import { Link } from "react-router";

import { routePaths } from "@/shared/config/routePaths";
import { useAuth } from "@/shared/lib/auth/useAuth";
import { Button } from "@/shared/ui/button";

export function Header() {
  const { isLoading, logout, user } = useAuth();
  const userName = user?.displayName || user?.email;

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link className="text-lg font-semibold" to={routePaths.home}>
          Todo App
        </Link>

        <div className="flex items-center gap-2">
          {isLoading ? null : user ? (
            <>
              <span className="max-w-48 truncate text-sm text-muted-foreground">
                {userName}
              </span>
              <Button type="button" variant="outline" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link to={routePaths.login}>Sign in</Link>
              </Button>
              <Button asChild>
                <Link to={routePaths.register}>Create account</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
