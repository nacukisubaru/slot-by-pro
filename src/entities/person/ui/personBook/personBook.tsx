import { useEffect, useState } from 'react';
import { useAppSelector } from 'shared/lib/store';
import {
	selectPersonError,
	selectPersonListLoader,
	selectPersons,
	selectPersonsMap,
} from '../../model/selector';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { GridTable } from 'shared/ui/gridTable';
import { usePerson } from '../../lib/hooks/usePerson';
import { Content, PersonName } from './styles';
import { PersonBookHeader } from './personBookHeader';
import { GridRows } from 'shared/ui/gridTable/types';
import { Truncate } from 'shared/ui/truncate';
import { Typography } from 'shared/ui/typography';
import { usePaginationFilter } from 'shared/lib/pagination';
import { PaginationHook } from 'shared/lib/pagination/hooks/types';

export const PersonBook = () => {
	const persons = useAppSelector(selectPersons);
	const personsMap = useAppSelector(selectPersonsMap);
	const isLoadingGeneral = useAppSelector(selectPersonListLoader);
	const error = useAppSelector(selectPersonError);
	const { setPerson, setOpenPersonBook, isOpenPersonBook } = usePerson();

	const { loadMore, isLoading } = usePaginationFilter() as PaginationHook;

	const [rows, setRows] = useState<GridRows[]>([]);
	const [headers] = useState([
		'Имя и фамилия',
		'Номер телефона',
		'Комментарий',
	]);

	useEffect(() => {
		const personMap = persons.map(person => {
			return {
				id: person.id,
				fields: [
					<Truncate>
						<PersonName>
							<Typography truncate={true}>
								{person.name}
							</Typography>
						</PersonName>
					</Truncate>,
					person.phone,
					person.notes,
				],
			};
		});

		setRows([{ rows: [{ cells: personMap }] }]);
	}, [persons]);

	const selectPerson = (personId: number) => {
		const person = personsMap.get(String(personId));
		if (person) {
			setPerson({
				...person,
			});
			setOpenPersonBook(false);
		}
	};

	return (
		<BasicCard show={isOpenPersonBook} variant={'secondary'}>
			<Content>
				<PersonBookHeader />
				<GridTable
					headers={headers}
					tableRows={rows}
					columnCount={3}
					onClickOnCard={selectPerson}
					onScrollEnd={loadMore}
					isLoading={isLoadingGeneral}
					isLoadingBottom={isLoading}
					error={error}
				/>
			</Content>
		</BasicCard>
	);
};
