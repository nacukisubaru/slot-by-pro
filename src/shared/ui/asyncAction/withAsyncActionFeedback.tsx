import { FC, ReactNode, useState } from 'react';
import { toast } from 'react-toastify';
import { Preloader } from 'shared/ui/spinner';
import { Flex } from 'shared/ui/flex';
import { CustomError } from 'shared/api';
import {
	ButtonContained,
	ButtonContainedProps,
} from '../buttons/buttonContained';

interface WithFeedbackProps extends ButtonContainedProps {
	onClick: () => Promise<CustomError | void>;
	children: ReactNode;
}

export const withAsyncActionFeedback = <P extends WithFeedbackProps>(
	WrappedComponent: FC<ButtonContainedProps> = ButtonContained,
) => {
	return (props: Omit<P, keyof WithFeedbackProps> & WithFeedbackProps) => {
		const [showPreloader, setShowPreloader] = useState(false);
		const { onClick, children, ...rest } = props as P;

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
					<WrappedComponent isFullWidth={true} {...(rest as P)}>
						<Flex $justify="center">
							<Preloader
								$borderColor={'#0c21634d'}
								$borderTopColor={'#7694f3'}
								$width="15px"
								$height="15px"
							/>
						</Flex>
					</WrappedComponent>
				) : (
					<WrappedComponent {...(rest as P)} onClick={submitAction}>
						{children}
					</WrappedComponent>
				)}
			</>
		);
	};
};
