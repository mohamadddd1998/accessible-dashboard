import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import ErrorPage from "../pages/error-page";
import LoadingFallback from "@/shared/components/loading/LoadingFallback";
import MainLayout from "@/layout/MainLayout";
import AuthLayout from "@/layout/AuthLayout";

export const DashboardPage = lazy(() => import("../pages/dashboard"));
export const LoginPage = lazy(() => import("../pages/login"));

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <AuthLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <LoginPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <DashboardPage />
          </Suspense>
        ),
      },
    ],
  },
]);
