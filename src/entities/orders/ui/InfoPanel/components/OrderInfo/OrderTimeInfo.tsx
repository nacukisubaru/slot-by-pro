import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, Fragment, useEffect, useState } from 'react';
import { formatDuration, formatTime } from 'shared/lib/time';

import { TextCard } from 'shared/ui/cards/textCard';
import { formatWithLocale } from 'shared/lib/datepicker';
import { MarginBottom } from './styles';
import { Order } from 'entities/orders';

export const OrderTimeInfo: FC<{ order: Order | null }> = ({ order }) => {
	const EnhancedTypography = withTypographyContainer(Typography);
	const [visitStart, setVisitStart] = useState('');

	useEffect(() => {
		if (order) {
			if (order.dt_start) {
				const start = formatTime({ time: order.dt_start });
				if (start) {
					setVisitStart(
						`${formatWithLocale(
							new Date(order.dt_start),
							'd MMMM (EEE)',
						)} ${start.time}`,
					);
				}
			}
		}
	}, [order]);

	return (
		<Fragment>
			{order && (
				<MarginBottom>
					<Flex $justify="space-between" $wrap="wrap" $gap="10px">
						<div>
							<EnhancedTypography mode="small">
								Дата и время
							</EnhancedTypography>
							<TextCard padding="4px 24px">{visitStart}</TextCard>
						</div>

						{order.participants_count && (
							<div>
								<EnhancedTypography mode="small">
									Гости
								</EnhancedTypography>
								<TextCard padding="4px 16px">
									{order.participants_count}
								</TextCard>
							</div>
						)}

						{visitStart && order.duration && (
							<div>
								<EnhancedTypography mode="small">
									Длительность
								</EnhancedTypography>
								<TextCard>
									{formatDuration(
										order.appointment?.dt_visit_start ||
											order.dt_start,
										order.duration,
									)}
								</TextCard>
							</div>
						)}
					</Flex>
				</MarginBottom>
			)}
		</Fragment>
	);
};
