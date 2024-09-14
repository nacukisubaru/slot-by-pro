import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ButtonContained, ButtonContainedProps } from '../buttonContained';
import { Preloader, WithPreloaderHOC } from 'shared/ui/spinner';
import { Flex } from 'shared/ui/flex';

export interface ActionButtonWithFeedbackProps
	extends ButtonContainedProps,
		WithPreloaderHOC {
	isSuccess: boolean;
}

export const ActionButtonWithFeedback: FC<
	ActionButtonWithFeedbackProps
> = props => {
	const [showPreloader, setShowPreloader] = useState(true);
	const { isLoading, error, isSuccess, children, ...rest } = props;

	useEffect(() => {
		if (isLoading) {
			setShowPreloader(true);
		} else {
			setShowPreloader(false);
		}
	}, [isLoading]);

	useEffect(() => {
		if (error?.status === 500) {
			toast.error('Ошибка! Отправить данные не удалось.');
		} else if (error?.status === 401) {
			toast.error(
				'Ошибка Авторизации! Пожалуйста авторизуйтесь и попробуйте снова.',
			);
		} else if (error?.status) {
			toast.error('Извините кажется произошла ошибка. Не верный запрос.');
		}
	}, [error]);

	useEffect(() => {
		if (isSuccess) {
			toast.success('Данные успешно отправлены');
		}
	}, [isSuccess]);

	return (
		<>
			{showPreloader ? (
				<ButtonContained {...rest}>
					<Flex $justify="center">
						<Preloader
							$borderColor={'#0c21634d'}
							$borderTopColor={'#7694f3'}
							$width="15px"
							$height="15px"
						/>
					</Flex>
				</ButtonContained>
			) : (
				<ButtonContained {...rest}>{children}</ButtonContained>
			)}
		</>
	);
};
