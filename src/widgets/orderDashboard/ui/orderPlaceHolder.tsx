import { useOrderInfo } from 'entities/orders';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { TypographyContainer } from './styles';
import { FC } from 'react';

interface OrderPlaceHolderProps {
	placeholder: string;
}

export const OrderPlaceHolder: FC<OrderPlaceHolderProps> = ({
	placeholder,
}) => {
	const { isOpen } = useOrderInfo();

	return (
		<>
			{!isOpen && (
				<Flex $justify="center" $alignItems="center">
					<TypographyContainer>
						<Typography colorVariant={'main'}>
							{placeholder}
						</Typography>
					</TypographyContainer>
				</Flex>
			)}
		</>
	);
};
