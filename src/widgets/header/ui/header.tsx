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
import { useAppSelector } from 'shared/lib/store';
import { selectWaitingOrders } from 'entities/orders';

export const Header = () => {
	const { openModal } = useModal();
	const orders = useAppSelector(selectWaitingOrders);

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
			<Search />
			<Column>
				<ButtonContained onClick={openModal} padding="8px 30px">
					Забронировать
				</ButtonContained>
			</Column>

			<Column>
				<ProfileButton>A</ProfileButton>
			</Column>
		</Wrapper>
	);
};
