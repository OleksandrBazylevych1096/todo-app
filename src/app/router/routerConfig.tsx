import type { RouteObject } from "react-router";

import { NotFoundPage } from "@/pages/NotFound/NotFound";

import { routePaths } from "../../shared/config/routePaths";
import { HomePage } from "@/pages/Home/Home";

export const routerConfig: RouteObject[] = [
  {
    path: routePaths.home,
    element: <HomePage />,
  },
  {
    path: routePaths.notFound,
    element: <NotFoundPage />,
  },
];
