import { Modal } from 'shared/ui/modal';
import { useModal } from 'shared/lib/modal';
import { FC } from 'react';
import { CardProps } from '../types';
import { Card } from './card';
import { CardContainer } from '../styles';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';

export const ModalCard: FC<CardProps> = props => {
	const { closeModal } = useModal();
	const { onClose, styles, canClose = true } = props;
	const handleClose = () => {
		if (canClose) {
			closeModal();
		}
		onClose && onClose();
	};

	return (
		<Modal>
			<CardContainer $width={styles?.width} $height={styles?.height}>
				<Card
					{...props}
					buttons={[<CloseIconButton onClick={handleClose} />]}
				/>
			</CardContainer>
		</Modal>
	);
};
