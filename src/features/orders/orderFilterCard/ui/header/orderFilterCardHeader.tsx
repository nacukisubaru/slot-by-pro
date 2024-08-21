import { Flex } from 'shared/ui/flex';
import { CloseIcon } from 'shared/ui/icons/close';
import { Typography } from 'shared/ui/typography';
import { HeaderWrapper } from './styles';

export const OrderFilterCardHeader = () => {
	return (
		<HeaderWrapper>
			<Flex $justify="space-between">
				<Typography mode={'h2'} isBold={true} colorVariant={'main'}>
					Фильтры
				</Typography>
				<CloseIcon />
			</Flex>
		</HeaderWrapper>
	);
};
