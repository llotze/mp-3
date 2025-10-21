import GlobalStyles from "./GlobalStyles";
import Root from "./components/Root";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

export default function App() {
  const router = createBrowserRouter([
    { path: "*", Component: Root }
  ]);
  return (
    <>
      <GlobalStyles />
      <RouterProvider router={router} />
    </>
  );
}
