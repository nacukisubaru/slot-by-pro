import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { HeaderWrapper } from './styles';
import { useModal } from 'shared/lib/modal';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';

export const OrderFilterCardHeader = () => {
	const { closeModal } = useModal();
	return (
		<HeaderWrapper>
			<Flex $justify="space-between">
				<Typography mode={'h2'} isBold={true} colorVariant={'main'}>
					Фильтры
				</Typography>
				<CloseIconButton onClick={closeModal}></CloseIconButton>
			</Flex>
		</HeaderWrapper>
	);
};
