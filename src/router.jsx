/* eslint-disable react-refresh/only-export-components */
import { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/home.jsx";
import RouteFallback from "./components/RouteFallback.jsx";

const MovieCategoria = lazy(() => import("./pages/movieCategorie.jsx"));
const MovieSearch = lazy(() => import("./pages/movieSearch.jsx"));
const MovieDetail = lazy(() => import("./pages/movieDetail.jsx"));
const PageNotFound = lazy(() => import("./pages/pageNotFound.jsx"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: (
      <Suspense fallback={<RouteFallback />}>
        <PageNotFound />
      </Suspense>
    ),
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/categoria/:tag",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <MovieCategoria />
          </Suspense>
        ),
      },
      {
        path: "/search",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <MovieSearch />
          </Suspense>
        ),
      },
      {
        path: "/movie/detalhes/:id",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <MovieDetail />
          </Suspense>
        ),
      },
    ],
  },
]);
