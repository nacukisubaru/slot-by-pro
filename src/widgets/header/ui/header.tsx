import { Search } from 'features/searchTables';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { Logo } from 'shared/ui/logo';
import { Column, Wrapper } from './styles';
import { Menu, MenuItem } from 'shared/ui/menu';
import { ProfileButton } from 'shared/ui/buttons/profileButton/profileButton';

import menuTableIcon from 'shared/assets/icons/menu-table-icon-no-active.svg';
import menuListIcon from 'shared/assets/icons/menu-list-icon-no-active.svg';

import menuTableIconActive from 'shared/assets/icons/menu-table-icon.svg';
import menuListIconActive from 'shared/assets/icons/menu-list-icon.svg';

import calendarIconActive from 'shared/assets/icons/calendarWhite.svg';
import calendarIconNotActive from 'shared/assets/icons/calendar.svg';

import contactMainIcon from 'shared/assets/icons/contact-main.svg';
import contactIcon from 'shared/assets/icons/contact.svg';

import { useModal } from 'shared/lib/modal';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	clearLoadedTable,
	resetBookingData,
	resetOrderDetail,
	selectWaitingOrders,
	setBookingThreadMod,
} from 'entities/orders';
import { resetPersonDetail } from 'entities/person';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import {
	selectSelectedTimeslot,
	selectTimeslots,
} from 'entities/toolbar/timeslots';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Flex } from 'shared/ui/flex';
import { useManageSlotAndOrders } from 'features/hallmapToolbar/currentTimeSwitch';

const ButtonWithLoader = withAsyncActionFeedback(ButtonContained, false, true);

export const Header = () => {
	const { openModal } = useModal();
	const dispatch = useAppDispatch();
	const orders = useAppSelector(selectWaitingOrders);
	const timeslots = useAppSelector(selectTimeslots);
	const selectedSlot = useAppSelector(selectSelectedTimeslot);
	const { pathname } = useLocation();
	const { openSlotsAndScrollTimeline } = useManageSlotAndOrders();
	const [isDisableBookingBtn, setDisableBookingBtn] = useState(false);

	const toBooking = async () => {
		await dispatch(resetBookingData());
		await dispatch(resetOrderDetail());
		await dispatch(resetPersonDetail());
		await dispatch(clearLoadedTable());
		openModal();
	};

	const accomodateGuests = async () => {
		await openSlotsAndScrollTimeline({
			hours: new Date().getHours().toString(),
		});
		await dispatch(setBookingThreadMod({ isWork: true }));
		toBooking();
	};

	useEffect(() => {
		if (selectedSlot === null && pathname === '/') {
			setDisableBookingBtn(true);
		} else {
			setDisableBookingBtn(false);
		}
	}, [selectedSlot, pathname]);

	return (
		<Wrapper>
			<Column>
				<Logo />
			</Column>
			<Column>
				<Menu>
					<MenuItem
						iconSrc={menuTableIcon}
						iconSrcActive={menuTableIconActive}
						link="/"
					/>
					<MenuItem
						iconSrc={menuListIcon}
						iconSrcActive={menuListIconActive}
						iconButtonStyles={{
							iconHeight: '17px',
							paddingButton: '9px 6px',
						}}
						link="/bookings"
					/>
					<MenuItem
						iconSrc={calendarIconNotActive}
						iconSrcActive={calendarIconActive}
						link="/waiting-list"
						counter={orders.length}
					/>
					<MenuItem
						iconSrc={contactMainIcon}
						iconSrcActive={contactIcon}
						link="/contact-book"
					/>
				</Menu>
			</Column>

			<Search hide={pathname === '/'} />

			<Column>
				<Flex $gap="10px">
					<ButtonWithLoader
						onClick={toBooking}
						padding="8px 30px"
						disablePreloader={timeslots.length ? true : false}
						disabled={isDisableBookingBtn}
					>
						Забронировать
					</ButtonWithLoader>

					<ButtonWithLoader
						onClick={accomodateGuests}
						padding="8px 30px"
						disablePreloader={timeslots.length ? true : false}
						disabled={isDisableBookingBtn}
					>
						Разместить
					</ButtonWithLoader>
				</Flex>
			</Column>

			<Column>
				<ProfileButton>A</ProfileButton>
			</Column>
		</Wrapper>
	);
};
