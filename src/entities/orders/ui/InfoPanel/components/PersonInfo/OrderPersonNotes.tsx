import { TVariant } from 'shared/ui/cards/basicCard';
import { FC } from 'react';
import { Person } from 'entities/person';
import { InfoFieldCard } from 'shared/ui/cards/infoFieldCard';

interface OrderPersonNotesProps {
	person?: Person | null;
	variant?: TVariant;
	title?: string;
	outputDashInsteadNotes?: boolean;
}

export const OrderPersonNotes: FC<OrderPersonNotesProps> = ({
	person,
	variant = 'main',
	title = 'Комментарий из карточки гостя',
	outputDashInsteadNotes = false,
}) => {
	return (
		<>
			{!outputDashInsteadNotes && !person?.notes ? (
				<></>
			) : (
				<InfoFieldCard variant={variant} title={title}>
					{person?.notes}
				</InfoFieldCard>
			)}
		</>
	);
};
