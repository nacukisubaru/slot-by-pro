import { TVariant } from 'shared/ui/cards/basicCard';
import { FC } from 'react';
import { PersonData } from 'entities/person';
import { InfoFieldCard } from 'shared/ui/cards/infoFieldCard';

interface OrderPersonNotesProps {
	person?: PersonData | null;
	variant?: TVariant;
	title?: string;
	outputDashInsteadNotes?: boolean;
	padding?: string;
}

export const OrderPersonNotes: FC<OrderPersonNotesProps> = ({
	person,
	variant = 'main',
	title = 'Комментарий из карточки гостя',
	outputDashInsteadNotes = false,
	padding = '8px 16px',
}) => {
	return (
		<>
			{!outputDashInsteadNotes && !person?.notes ? (
				<></>
			) : (
				<>
					<InfoFieldCard
						variant={variant}
						title={title}
						styles={{ padding }}
					>
						{person?.notes}
					</InfoFieldCard>
				</>
			)}
		</>
	);
};
