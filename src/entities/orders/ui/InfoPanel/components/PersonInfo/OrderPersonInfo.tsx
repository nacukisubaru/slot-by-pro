import { FC } from 'react';
import { OrderPersonInfoProps } from '../../types/props';
import { OrderPersonInfoCard } from './OrderPersonInfoCard';
import { OrderPersonInfoContent } from './OrderPersonInfoContent';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { useModal } from 'shared/lib/modal';
import { setSelectedPerson } from 'entities/person';
import { useAppDispatch } from 'shared/lib/store';

export const OrderPersonInfo: FC<OrderPersonInfoProps> = ({ person }) => {
	const { openModal } = useModal();
	const dispatch = useAppDispatch();

	const openPerson = () => {
		dispatch(setSelectedPerson(person));
		openModal();
	};

	return (
		<OrderPersonInfoCard buttons={[<PenIconButton onClick={openPerson} />]}>
			<OrderPersonInfoContent person={person} />
		</OrderPersonInfoCard>
	);
};
