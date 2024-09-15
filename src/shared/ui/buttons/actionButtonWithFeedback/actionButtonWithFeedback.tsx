import { FC, useState } from 'react';
import { toast } from 'react-toastify';
import { ButtonContained, ButtonContainedProps } from '../buttonContained';
import { Preloader } from 'shared/ui/spinner';
import { Flex } from 'shared/ui/flex';
import { CustomError } from 'shared/api';

export interface ActionButtonWithFeedbackProps extends ButtonContainedProps {
	onClick: () => Promise<CustomError | void>;
}

export const ActionButtonWithFeedback: FC<
	ActionButtonWithFeedbackProps
> = props => {
	const [showPreloader, setShowPreloader] = useState(false);
	const { children, onClick, ...rest } = props;

	const showError = (error: CustomError) => {
		if (error) {
			let errorText;
			if (error.code === 'ERR_NETWORK') {
				errorText = 'Вы не в сети!';
				return;
			}

			switch (error.status) {
				case 500:
					errorText = 'Ошибка! Отправить данные не удалось.';
					break;
				case 401:
					errorText =
						'Ошибка Авторизации! Пожалуйста авторизуйтесь и попробуйте снова.';
					break;
				default:
					errorText =
						'Извините кажется произошла ошибка. Не верный запрос.';
			}

			toast.error(errorText);
		}
	};

	const submitAction = async () => {
		if (onClick) {
			setShowPreloader(true);
			const res = await onClick();
			setShowPreloader(false);
			if (res) {
				showError(res);
			} else {
				toast.success('Данные успешно отправлены');
			}
		}
	};

	return (
		<>
			{showPreloader ? (
				<ButtonContained>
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
				<ButtonContained {...rest} onClick={submitAction}>
					{children}
				</ButtonContained>
			)}
		</>
	);
};
