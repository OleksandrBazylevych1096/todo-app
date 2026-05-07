import type { RouteObject } from "react-router";

import { HomePage } from "@/pages/Home/ui/Home";
import { LoginPage } from "@/pages/Login/Login";
import { NotFoundPage } from "@/pages/NotFound/NotFound";
import { RegisterPage } from "@/pages/Register/Register";
import { TodoListPage } from "@/pages/TodoList/ui/TodoListPage";
import { routePaths } from "@/shared/config/routePaths";

export const routerConfig: RouteObject[] = [
  {
    path: routePaths.home,
    element: <HomePage />,
  },
  {
    path: routePaths.todoList,
    element: <TodoListPage />,
  },
  {
    path: routePaths.login,
    element: <LoginPage />,
  },
  {
    path: routePaths.register,
    element: <RegisterPage />,
  },
  {
    path: routePaths.notFound,
    element: <NotFoundPage />,
  },
];

