import { BasicCard, TVariant } from 'shared/ui/cards/basicCard';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { AdditionalContent } from './styles';
import { FC } from 'react';
import { Person } from 'entities/person';

const EnhancedTypography = withTypographyContainer(Typography);

interface OrderPersonNotesProps {
	person?: Person | null;
	variant?: TVariant;
	title?: string;
}

export const OrderPersonNotes: FC<OrderPersonNotesProps> = ({
	person,
	variant = 'main',
	title = 'Комментарий из карточки гостя',
}) => {
	return (
		<>
			{person?.notes && (
				<>
					<EnhancedTypography mode="small">
						{title}
					</EnhancedTypography>
					<BasicCard variant={variant}>
						<AdditionalContent>
							<Typography>{person.notes}</Typography>
						</AdditionalContent>
					</BasicCard>
				</>
			)}
		</>
	);
};
