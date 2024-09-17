import { PreloaderContainer } from "app/routers/styles";
import { HallmapGameLab } from "pages/hallmapGameLab";
import { lazy, Suspense } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Preloader } from "shared/ui/spinner";

const HomePage = lazy(() => import('pages/homePage').then(module => ({ 
    default: module.HomePage
})));

const Reservations = lazy(() => import('pages/reservations').then(module => ({ 
    default: module.Reservations
})));

const Applications = lazy(() => import('pages/applications').then(module => ({ 
    default: module.Applications
})));

export const AppRouter = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: (
                <Suspense fallback={
                    <PreloaderContainer>
                        <Preloader />
                    </PreloaderContainer>
                }>
                    <HomePage />
                </Suspense>
            ),
        },
        {
            path: "/booking",
            element: (
                <Suspense fallback={
                    <PreloaderContainer>
                        <Preloader />
                    </PreloaderContainer>
                }> 
                    <Reservations />
                </Suspense>
            ),
        },
        {
            path: "/applications",
            element: (  
            <Suspense fallback={
                <PreloaderContainer>
                    <Preloader />
                </PreloaderContainer>
            }> 
                <Applications />
            </Suspense>
            ),
        },
		{
			path: '/hallmap-game-lab',
			element: (
				<HallmapGameLab />
			)
		}
    ]);

    return <RouterProvider router={router} />;
}