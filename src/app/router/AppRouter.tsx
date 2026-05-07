import { Route, Routes } from "react-router";

import { routerConfig } from "./routerConfig";

export function AppRouter() {
  return (
    <Routes>
      {routerConfig.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
    </Routes>
  );
}
