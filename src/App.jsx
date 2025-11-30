import React from "react";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import AllTasksPage from "./pages/AllTasksPage";
import NotFoundPage from "./pages/NotFoundPage";

function getFirstSubfolder(url) {
  try {
    const urlObj = new URL(url);

    const pathParts = urlObj.pathname.split("/").filter(Boolean);
    const countParams = pathParts.length;
    const isLocalHost = window.location.href.includes("localhost");

    return isLocalHost ? "" : pathParts[0] || "";
  } catch (error) {
    console.error("Invalid URL:", error);
    return "";
  }
}

const startPath = getFirstSubfolder(window.location.href) ?? "/";

const router = createBrowserRouter([
  {
    path: `${startPath}`,
    element: <HomePage />,
  },
  {
    path: `${startPath}/tasks`,
    element: <AllTasksPage />,
  },
  {
    path: `${startPath}/*`,
    element: <NotFoundPage />,
  },
]);

// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <>
//       <Route index element={<HomePage />} />
//       <Route path={`${startPath}/tasks`} element={<AllTasksPage />} />
//       <Route path="*" element={<NotFoundPage />} />
//     </>
//   )
// );

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
