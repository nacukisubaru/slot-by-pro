import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { TextCard } from 'shared/ui/cards/textCard';
import { MarginBottom } from './styles';
import { Fragment } from 'react/jsx-runtime';
import { FC } from 'react';
import { Order } from 'entities/orders';

export const OrderNotesInfo: FC<{ order: Order | null }> = ({ order }) => {
	const EnhancedTypography = withTypographyContainer(Typography);
	return (
		<Fragment>
			{order && (
				<MarginBottom>
					<EnhancedTypography mode="small">
						Комментарий по бронированию
					</EnhancedTypography>
					{order?.notes ? (
						<TextCard fitContent={false}>
							{order?.notes}
						</TextCard>
					) : (
						<Typography style={{ marginLeft: '12px' }}>—</Typography>
					)}
				</MarginBottom>
			)}
		</Fragment>
	);
};
