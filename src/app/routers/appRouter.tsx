import { Applications } from "pages/applications";
import { HomePage } from "pages/homePage";
import { Reservations } from "pages/reservations";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

export const AppRouter = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <HomePage />,
        },
        {
            path: "/reservations",
            element: <Reservations />,
        },
        {
            path: "/applications",
            element: <Applications />,
        },
    ]);

    return <RouterProvider router={router} />;
}