import { CustomError } from 'shared/api';

export interface WithPreloaderHOC {
	isLoading: boolean;
	error?: CustomError | null;
}

export interface PreloaderProps {
	$borderColor?: string;
	$borderTopColor?: string;
	$height?: string;
	$width?: string;
}
