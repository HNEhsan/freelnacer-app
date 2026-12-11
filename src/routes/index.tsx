import { createBrowserRouter } from "react-router";
import { NotFound } from "../pages/NotFound";
import { Auth } from "../pages/Auth";
import { Forbidden } from "../pages/Forbidden";


export const router = createBrowserRouter([
  {
    path: "/auth",
    element: <Auth />
  },
  {
    path: "/403",
    element: <Forbidden />,
  },
  {
    path: "*",
    element: <NotFound />
  }
]);

// export const router = createBrowserRouter([
//   {
//     element: <MainLayout />,
//     children: [
//       {
//         path: "/",
//         element: <Home />,
//       },
//       {
//         path: "/dashboard",
//         element: <Dashboard />,
//       },
//     ],
//   },
//   {
//     path: "/auth",
//     element: <Auth />,
//   },
// ]);