import { FC } from 'react';
import { OrderPersonInfoProps } from '../../types/props';
import { OrderPersonInfoCard } from './OrderPersonInfoCard';
import { OrderPersonInfoContent } from './OrderPersonInfoContent';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';

export const OrderPersonInfo: FC<OrderPersonInfoProps> = ({ person }) => {
	return (
		<OrderPersonInfoCard buttons={[<PenIconButton onClick={() => {}} />]}>
			<OrderPersonInfoContent person={person} />
		</OrderPersonInfoCard>
	);
};
