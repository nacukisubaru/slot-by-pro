import { UseFormReturn } from 'react-hook-form';

export type FormContextType = {
	formMethods: UseFormReturn<FormValues>;
	activeBookingBtn: () => void;
	bookingBtnIsActive: boolean;
};

export type FormValues = {
	phone: string;
	name: string;
	notes: string;
};
