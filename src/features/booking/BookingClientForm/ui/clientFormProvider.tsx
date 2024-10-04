import { FormProvider, useForm } from 'react-hook-form';
import { FC, ReactNode, useCallback, useState } from 'react';
import { FormValues } from '../types';
import { FormContext } from '../lib/helpers/context';

interface ClientFormProviderProps {
	children: ReactNode;
}

export const ClientFormProvider: FC<ClientFormProviderProps> = ({
	children,
}) => {
	const formMethods = useForm<FormValues>({
		defaultValues: {
			phone: '',
			name: '',
			notes: '',
		},
	});

	const [bookingBtnIsActive, setActiveSaveBookingBtn] = useState(true);

	const activeBookingBtn = useCallback(() => {
		setActiveSaveBookingBtn(false);
	}, []);

	return (
		<FormContext.Provider
			value={{
				formMethods,
				activeBookingBtn,
				bookingBtnIsActive,
			}}
		>
			<FormProvider {...formMethods}>{children}</FormProvider>
		</FormContext.Provider>
	);
};
