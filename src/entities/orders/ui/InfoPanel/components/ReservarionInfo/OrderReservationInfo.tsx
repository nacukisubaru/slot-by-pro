import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, Fragment, useEffect, useState } from 'react';
import { OrderReservationInfoProps } from '../../types/props';
import { formatDuration, formatTime } from 'shared/lib/time';
import { Container, Content, TablesList } from './styles';
import { TextCard } from 'shared/ui/cards/textCard';
import { formatWithLocale } from 'shared/lib/datepicker';

export const OrderReservationInfo: FC<OrderReservationInfoProps> = ({
	appointment,
	notes,
}) => {
	const EnhancedTypography = withTypographyContainer(Typography);
	const [visitStart, setVisitStart] = useState('');

	useEffect(() => {
		if (appointment) {
			if (appointment.dt_start) {
				const start = formatTime({ time: appointment.dt_start });
				if (start) {
					setVisitStart(
						formatWithLocale(
							new Date(appointment.dt_start),
							'd MMM (EEE)',
						) +
							' ' +
							start.time,
					);
				}
			}
		}
	}, [appointment]);

	return (
		<Fragment>
			{appointment && (
				<Content>
					<Flex $justify="space-between">
						{visitStart && appointment.duration && (
							<Container>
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
							</Container>
						)}

						<Container>
							<EnhancedTypography mode="small">
								Время
							</EnhancedTypography>
							<TextCard>{visitStart}</TextCard>
						</Container>

						<Container>
							{appointment.participants_count && (
								<>
									<EnhancedTypography mode="small">
										Гости
									</EnhancedTypography>
									<TextCard>
										{appointment.participants_count}
									</TextCard>
								</>
							)}
						</Container>
					</Flex>

					{appointment.resources && (
						<Container>
							<EnhancedTypography mode="small">
								Стол
							</EnhancedTypography>
							<TablesList>
								{appointment.resources.map(resource => {
									return (
										<TextCard key={resource.id}>
											{resource.name}
										</TextCard>
									);
								})}
							</TablesList>
						</Container>
					)}

					<EnhancedTypography mode="small">
						Комментарий по бронированию
					</EnhancedTypography>
					<TextCard fitContent={false}>
						{notes ? notes : 'Нет комментария'}
					</TextCard>
				</Content>
			)}
		</Fragment>
	);
};
