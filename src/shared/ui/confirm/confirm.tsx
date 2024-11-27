import { useModal } from 'shared/lib/modal';
import { ButtonOutlined } from '../buttons/buttonOutlined';
import { ModalCard } from '../cards/modalCard';
import { Flex } from '../flex';
import { Typography } from '../typography';
import { ButtonsContainer, Circle, MarginBottom } from './styles';
import { Img } from '../imgStyledComponent';
import marker from 'assets/icons/exclamation-mark.svg';
import { FC, ReactNode } from 'react';
import { ButtonContained } from '../buttons/buttonContained';

interface ConfirmProps {
	confirmButton?: ReactNode;
	cancelButtonLabel?: string;
	title: string;
	canClose?: boolean;
	onClose?: () => void;
	cancelButtonContained?: boolean;
	buttonsReversed?: boolean;
}

export const Confirm: FC<ConfirmProps> = ({
	confirmButton,
	cancelButtonLabel = 'Нет',
	title,
	canClose = true,
	onClose,
	cancelButtonContained = false,
	buttonsReversed,
}) => {
	const { closeModal } = useModal();

	const close = () => {
		onClose?.();
		if (canClose) {
			closeModal();
		}
	};

	return (
		<ModalCard styles={{ cardVariant: 'default' }} onClose={onClose}>
			<MarginBottom>
				<Flex $justify="center">
					<Circle>
						<Img src={marker} $size="giant" />
					</Circle>
				</Flex>
			</MarginBottom>
			<MarginBottom>
				<Flex $justify="center">
					<Typography
						mode={'large'}
						isBold={true}
						textAlignCenter={true}
						whiteSpace="break-spaces"
					>
						{title}
					</Typography>
				</Flex>
			</MarginBottom>
			<ButtonsContainer>
				<Flex
					$justify="center"
					$direction={buttonsReversed ? 'column-reverse' : 'column'}
					$gap="15px"
				>
					{confirmButton ? (
						confirmButton
					) : (
						<ButtonOutlined>Да</ButtonOutlined>
					)}
					{cancelButtonContained ? (
						<ButtonContained onClick={close}>
							{cancelButtonLabel}
						</ButtonContained>
					) : (
						<ButtonOutlined onClick={close}>
							{cancelButtonLabel}
						</ButtonOutlined>
					)}
				</Flex>
			</ButtonsContainer>
		</ModalCard>
	);
};
