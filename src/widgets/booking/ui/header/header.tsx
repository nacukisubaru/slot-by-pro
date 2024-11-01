import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { Flex } from 'shared/ui/flex';
import { BookIcon, BookWhiteIcon } from 'shared/ui/icons/book';
import { Typography } from 'shared/ui/typography';
import { CardContent, Container } from './styles';
import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';
import { useModal } from 'shared/lib/modal';
import { usePerson } from 'entities/person';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	resetBookingData,
	resetOrderDetail,
	resetOrderVisit,
	selectBookingApplicationMod,
	selectOrderBookingData,
	selectOrderDetail,
	setBookingApplicationMod,
	setBookingThreadMod,
	useOrderInfoWithoutError,
	useOrderState,
} from 'entities/orders';
import { FC, useEffect, useState } from 'react';
import { usePaginationFilterPersons } from 'shared/lib/pagination';
import { PaginationHook } from 'shared/lib/pagination';

interface HeaderProps {
	prohibitToClose: boolean;
}

export const Header: FC<HeaderProps> = ({ prohibitToClose }) => {
	const { closeModal } = useModal();
	const {
		setOpenPersonBook,
		setSearchMode,
		setPerson,
		isOpenPersonBook,
		searchMode,
	} = usePerson();
	const orderInfo = useOrderInfoWithoutError();
	const dispatch = useAppDispatch();
	const [headerTitle, setHeaderTitle] = useState('Новое бронирование');
	const orderDetail = useAppSelector(selectOrderDetail);
	const { isWaitingList } = useOrderState(orderDetail);
	const { fetchDataWithDispatch } = usePaginationFilterPersons() as PaginationHook;
	const applicationMod = useAppSelector(selectBookingApplicationMod);
	const bookingData = useAppSelector(selectOrderBookingData);

	const showHidePersonBookHandler = () => {
		if (!applicationMod) {
			if (searchMode === 'searchByName') {
				if (isOpenPersonBook) {
					setOpenPersonBook(false);
				} else {
					setOpenPersonBook(true);
				}
			} else {
				setOpenPersonBook(true);
				setSearchMode('searchByName');
			}

			fetchDataWithDispatch({ search: '', page: 1 });
		}
	};

	const closeBooking = () => {
		if (prohibitToClose) {
			return;
		}

		if (applicationMod) {
			dispatch(setBookingApplicationMod({isWork: false}));
		}

		//TODO нужно сделать чтобы сброс работал но чтобы окно заказа оставалось
		//открытым после выхода
		if (!isWaitingList) {
			orderInfo?.close();
			dispatch(resetBookingData());
			dispatch(resetOrderDetail());
			dispatch(resetOrderVisit());
			setPerson(null);
			dispatch(setBookingThreadMod({ isWork: false }));
		}
		
		closeModal();
	};

	useEffect(() => {
		if (orderDetail && !applicationMod) {
			setHeaderTitle(
				`${
					orderDetail.status === 'waiting_list'
						? 'Заявка'
						: 'Бронирование'
				} ${orderDetail.id.toString()}`,
			);
		}

		if (applicationMod) {
			if (bookingData?.id) {
				setHeaderTitle(`Заявка № ${bookingData.id}`);
			} else {
				setHeaderTitle('Новая заявка');
			}
		}
	}, [orderDetail, applicationMod]);

	return (
		<Container>
			<Container>
				<Flex $justify="space-between">
					{/* TODO отрефакторить сделать один компонент разные кейсы разные пропсы */}
					{!isOpenPersonBook || searchMode === 'searchByPhone' ? (
						<ButtonOutlined
							color={'main'}
							onClick={showHidePersonBookHandler}
						>
							<Flex
								$gap="8px"
								$alignItems="center"
								$cursor="pointer"
							>
								<BookIcon />
								<Typography
									mode={'h2'}
									colorVariant={'main'}
									isBold={true}
								>
									Гости
								</Typography>
							</Flex>
						</ButtonOutlined>
					) : (
						isOpenPersonBook &&
						searchMode === 'searchByName' && (
							<ButtonContained
								color={'main'}
								onClick={showHidePersonBookHandler}
							>
								<Flex
									$gap="8px"
									$alignItems="center"
									$cursor="pointer"
								>
									<BookWhiteIcon />
									<Typography
										mode={'h2'}
										colorVariant={'white'}
										isBold={true}
									>
										Гости
									</Typography>
								</Flex>
							</ButtonContained>
						)
					)}
					<CloseIconButton onClick={closeBooking} />
				</Flex>
			</Container>
			<BasicCard fitContent={true}>
				<CardContent>
					<Typography mode={'large'} colorVariant={'main'}>
						{headerTitle}
					</Typography>
				</CardContent>
			</BasicCard>
		</Container>
	);
};
