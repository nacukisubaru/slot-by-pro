import { PreloaderContainer } from 'app/routers/styles';
import { ContactBook } from 'pages/contactBook/ui/contactBook';
import { WaitingList } from 'pages/waitingList';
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
		{
			path: '/waiting-list',
			element: (
				<Suspense
					fallback={
						<PreloaderContainer>
							<Preloader />
						</PreloaderContainer>
					}
				>
					<WaitingList />
				</Suspense>
			),
		},
		{
			path: '/contact-book',
			element: (
				<Suspense
					fallback={
						<PreloaderContainer>
							<Preloader />
						</PreloaderContainer>
					}
				>
					<ContactBook />
				</Suspense>
			),
		},
	]);

	return <RouterProvider router={router} />;
};
