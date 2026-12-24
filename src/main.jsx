import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "react-query";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import Home from "./pages/home.jsx";
import MovieCategoria from "./pages/movieCategorie.jsx";
import MovieSearch from "./pages/movieSearch.jsx";
import { QuerySearchProvider } from "./Context/movieSearchProvider.jsx";
import MovieDetail from "./pages/movieDetail.jsx";
import PageNotFound from "./pages/pageNotFound.jsx";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <PageNotFound />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/categoria/:tag",
        element: <MovieCategoria />,
      },
      {
        path: "/search",
        element: <MovieSearch />,
      },
      {
        path: "/movie/detalhes/:id",
        element: <MovieDetail />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <QuerySearchProvider>
        <RouterProvider router={router} />
      </QuerySearchProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
