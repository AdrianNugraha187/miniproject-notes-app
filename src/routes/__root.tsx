import { createRootRoute } from "@tanstack/react-router";
import ErrorPage from "../pages/ErrorPage";
import PageNotFound from "../pages/PageNotFound";
import AppLayout from "../layout/AppLayout";

export const Route = createRootRoute({
  component: AppLayout,
  errorComponent: ErrorPage,
  notFoundComponent: PageNotFound,
});
