import { PreloaderContainer } from 'app/routers/styles';
import { lazy, Suspense } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { Preloader } from 'shared/ui/spinner';

const HomePage = lazy(() =>
	import('pages/homePage').then(module => ({
		default: module.HomePage,
	})),
);

const Bookings = lazy(() =>
	import('pages/bookings').then(module => ({
		default: module.Bookings,
	})),
);

const Applications = lazy(() =>
	import('pages/applications').then(module => ({
		default: module.Applications,
	})),
);

export const AppRouter = () => {
	const router = createBrowserRouter([
		{
			path: '/',
			element: (
				<Suspense
					fallback={
						<PreloaderContainer>
							<Preloader />
						</PreloaderContainer>
					}
				>
					<HomePage />
				</Suspense>
			),
		},
		{
			path: '/bookings',
			element: (
				<Suspense
					fallback={
						<PreloaderContainer>
							<Preloader />
						</PreloaderContainer>
					}
				>
					<Bookings />
				</Suspense>
			),
		},
		{
			path: '/applications',
			element: (
				<Suspense
					fallback={
						<PreloaderContainer>
							<Preloader />
						</PreloaderContainer>
					}
				>
					<Applications />
				</Suspense>
			),
		},
	]);

	return <RouterProvider router={router} />;
};
