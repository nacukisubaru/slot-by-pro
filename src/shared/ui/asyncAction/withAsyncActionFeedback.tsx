import { FC, ReactNode, useState } from 'react';
import { toast } from 'react-toastify';
import { Preloader } from 'shared/ui/spinner';
import { Flex } from 'shared/ui/flex';
import { CustomError } from 'shared/api';
import {
	ButtonContained,
	ButtonContainedProps,
} from '../buttons/buttonContained';
import { showError } from 'shared/lib/asyncActionFeedback';

interface WithFeedbackProps extends ButtonContainedProps {
	onClick: () => Promise<CustomError | void>;
	children: ReactNode;
	disableSuccessToast?: boolean;
}

export const withAsyncActionFeedback = <P extends WithFeedbackProps>(
	WrappedComponent: FC<ButtonContainedProps> = ButtonContained,
	disableSuccessToast = false,
) => {
	return (props: Omit<P, keyof WithFeedbackProps> & WithFeedbackProps) => {
		const [showPreloader, setShowPreloader] = useState(false);
		const { onClick, children, ...rest } = props as P;

		const submitAction = async () => {
			if (onClick) {
				setShowPreloader(true);
				const res = await onClick();
				setShowPreloader(false);
				if (res) {
					showError(res);
				} else {
					if (!disableSuccessToast) {
						toast.success('Данные успешно отправлены');
					}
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
