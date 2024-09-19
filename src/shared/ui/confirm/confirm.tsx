import { useModal } from 'shared/lib/modal';
import { ButtonOutlined } from '../buttons/buttonOutlined';
import { ModalCard } from '../cards/modalCard';
import { Flex } from '../flex';
import { Typography } from '../typography';
import { ButtonsContainer, Circle, MarginBottom } from './styles';
import { Img } from '../imgStyledComponent';
import marker from 'assets/icons/exclamation-mark.svg';
import { FC, ReactNode } from 'react';

interface ConfirmProps {
	confirmButton?: ReactNode;
	title: string;
}

export const Confirm: FC<ConfirmProps> = ({ confirmButton, title }) => {
	const { closeModal } = useModal();
	return (
		<ModalCard styles={{ cardVariant: 'default' }}>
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
					>
						{title}
					</Typography>
				</Flex>
			</MarginBottom>
			<ButtonsContainer>
				<Flex $justify="center" $direction="column" $gap="15px">
					{confirmButton ? (
						confirmButton
					) : (
						<ButtonOutlined>Да</ButtonOutlined>
					)}
					<ButtonOutlined onClick={closeModal}>Нет</ButtonOutlined>
				</Flex>
			</ButtonsContainer>
		</ModalCard>
	);
};
