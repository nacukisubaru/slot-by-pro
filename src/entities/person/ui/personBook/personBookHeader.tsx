import { usePerson } from 'entities/person/lib/hooks/usePerson';
import { FC, useEffect, useState } from 'react';
import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { Flex } from 'shared/ui/flex';
import { Header } from './styles';
import { InputSearch } from 'shared/ui/inputSearch';
import { SearchContainer } from './styles';
import { useDebounceCallback } from 'shared/lib/debounce';
import { Typography } from 'shared/ui/typography';
import { usePaginationFilterPersons } from 'shared/lib/pagination';
import { PaginationHook } from 'shared/lib/pagination';
import { useAppSelector } from 'shared/lib/store';
import { selectBookingApplicationMod } from 'entities/orders';

interface PersonBookHeaderProps { }

export const PersonBookHeader: FC<PersonBookHeaderProps> = () => {
	const { setOpenPersonBook, setSearchMode, searchMode, isOpenPersonBook } =
		usePerson();
	const { fetchDataWithDispatch, filters } =
		usePaginationFilterPersons() as PaginationHook;
	const [isResetSearch, resetSearchInput] = useState(false);
	const applicationMod = useAppSelector(selectBookingApplicationMod);

	const closePersonBook = () => {
		setOpenPersonBook(false);
		setSearchMode('searchByName');
		resetSearchInput(true);
	};

	const debouncedDispatch = useDebounceCallback((search: string) => {
		fetchDataWithDispatch({ search, page: 1 });
	}, 500);

	const search = async (event: React.ChangeEvent<HTMLInputElement>) => {
		const search = event.target.value;
		debouncedDispatch(search);
	};

	useEffect(() => {
		if (isOpenPersonBook) {
			resetSearchInput(false);
		}
	}, [isOpenPersonBook]);

	return (
		<Header>
			<Flex $justify="space-between">
				{searchMode === 'searchByName' ? (
					<SearchContainer>
						<InputSearch onChange={search} clear={isResetSearch} />
					</SearchContainer>
				) : (
					<Typography mode={'large'}>
						Поиск по номеру телефона: {filters.search}
					</Typography>
				)}
				{!applicationMod && (
					<CloseIconButton onClick={closePersonBook} />
				)}
			</Flex>
		</Header>
	);
};
