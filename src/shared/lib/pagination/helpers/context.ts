import { createContext } from 'react';
import { PaginationHook } from '../hooks/types';

export const PaginationFilterContext = createContext<
	PaginationHook | undefined
>(undefined);
