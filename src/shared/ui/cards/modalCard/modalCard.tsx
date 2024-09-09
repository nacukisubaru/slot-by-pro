import { Modal } from 'shared/ui/modal';
import { BasicCard } from '../basicCard';
import { CardContainer, ContentContainer, HeaderWrapper } from './styles';
import { useModal } from 'shared/lib/modal';
import { Flex } from 'shared/ui/flex';
import { TMode, Typography } from 'shared/ui/typography';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { FC, ReactNode } from 'react';

interface ModalCardProps {
	children: ReactNode;
	headerContent: ReactNode;
	styles?: {
		height?: string;
		width?: string;
		fontSize?: TMode;
		isBold?: boolean;
	};
	indentsCard?: boolean;
	onClose?: () => void;
}

export const ModalCard: FC<ModalCardProps> = ({
	children,
	headerContent,
	styles = {
		width: '595px',
		height: '565px',
		fontSize: 'h2',
		isBold: true,
	},
	indentsCard = true,
	onClose,
}) => {
	const { closeModal } = useModal();

	const handleClose = () => {
		closeModal();
		onClose && onClose();
	};

	return (
		<Modal>
			<CardContainer $width={styles?.width} $height={styles?.height}>
				<BasicCard variant={'main'}>
					<HeaderWrapper>
						<Flex $justify="space-between" $alignItems="center">
							<Typography
								mode={styles.fontSize}
								isBold={styles.isBold}
								colorVariant={'main'}
							>
								{headerContent}
							</Typography>
							<CloseIconButton
								onClick={handleClose}
							></CloseIconButton>
						</Flex>
					</HeaderWrapper>
					<ContentContainer $margins={indentsCard}>
						{children}
					</ContentContainer>
				</BasicCard>
			</CardContainer>
		</Modal>
	);
};
