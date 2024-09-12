import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, Fragment, useEffect, useState } from 'react';
import { formatDuration, formatTime } from 'shared/lib/time';

import { TextCard } from 'shared/ui/cards/textCard';
import { formatWithLocale } from 'shared/lib/datepicker';
import { MarginBottom } from './styles';
import { Appointment } from 'entities/orders';

export const OrderTimeInfo: FC<{ appointment?: Appointment }> = ({
	appointment,
}) => {
	const EnhancedTypography = withTypographyContainer(Typography);
	const [visitStart, setVisitStart] = useState('');

	useEffect(() => {
		if (appointment) {
			if (appointment.dt_start) {
				const start = formatTime({ time: appointment.dt_start });
				if (start) {
					setVisitStart(
						`${formatWithLocale(
							new Date(appointment.dt_start),
							'd MMM (EEE)',
						)} ${start.time}`,
					);
				}
			}
		}
	}, [appointment]);

	return (
		<Fragment>
			{appointment && (
				<MarginBottom>
					<Flex $justify="space-between" $wrap="wrap" $gap="10px">
						<div>
							<EnhancedTypography mode="small">
								Дата и время
							</EnhancedTypography>
							<TextCard>{visitStart}</TextCard>
						</div>

						{appointment.participants_count && (
							<div>
								<EnhancedTypography mode="small">
									Гости
								</EnhancedTypography>
								<TextCard padding="4px 16px">
									{appointment.participants_count}
								</TextCard>
							</div>
						)}

						{visitStart && appointment.duration && (
							<div>
								<EnhancedTypography mode="small">
									Длительность
								</EnhancedTypography>
								<TextCard>
									{formatDuration(
										appointment.dt_visit_start ||
											appointment.dt_start,
										appointment.duration,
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
