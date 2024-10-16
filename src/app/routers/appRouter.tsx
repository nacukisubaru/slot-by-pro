import { useAppInit } from 'app/lib/hooks/useAppInit';
import { PreloaderContainer } from 'app/routers/styles';
import { ContactBook } from 'pages/contactBook';
import { HallmapEditor } from 'pages/hallmapEditor';
import { HallmapGameLab } from 'pages/hallmapGameLab';
import { WaitingList } from 'pages/waitingList';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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

const AppInit = () => {
	useAppInit();
	return <></>;
};

export const AppRouter = () => {
	return (
		<BrowserRouter>
			<AppInit />
			<Routes>
				<Route
					path="/"
					element={
						<Suspense
							fallback={
								<PreloaderContainer>
									<Preloader />
								</PreloaderContainer>
							}
						>
							<HomePage />
						</Suspense>
					}
				/>
				<Route
					path="/bookings"
					element={
						<Suspense
							fallback={
								<PreloaderContainer>
									<Preloader />
								</PreloaderContainer>
							}
						>
							<Bookings />
						</Suspense>
					}
				/>
				<Route
					path="/applications"
					element={
						<Suspense
							fallback={
								<PreloaderContainer>
									<Preloader />
								</PreloaderContainer>
							}
						>
							<Applications />
						</Suspense>
					}
				/>
				<Route
					path="/waiting-list"
					element={
						<Suspense
							fallback={
								<PreloaderContainer>
									<Preloader />
								</PreloaderContainer>
							}
						>
							<WaitingList />
						</Suspense>
					}
				/>
				<Route
					path="/contact-book"
					element={
						<Suspense
							fallback={
								<PreloaderContainer>
									<Preloader />
								</PreloaderContainer>
							}
						>
							<ContactBook />
						</Suspense>
					}
				/>
				<Route
					path="/hallmap-game-lab"
					element={
						<Suspense
							fallback={
								<PreloaderContainer>
									<Preloader />
								</PreloaderContainer>
							}
						>
							<HallmapGameLab />
						</Suspense>
					}
				/>
				<Route
					path="/preferences/editor"
					element={
						<Suspense
							fallback={
								<PreloaderContainer>
									<Preloader />
								</PreloaderContainer>
							}
						>
							<HallmapEditor />
						</Suspense>
					}
				/>
			</Routes>
		</BrowserRouter>
	);
};
