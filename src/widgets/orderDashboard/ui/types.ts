import { ReactNode } from 'react';

export interface OrderDashboardProps {
	children: ReactNode;
	goToBooking?: boolean;
	marginLeft?: boolean;
	includeOrderDetailButtons?: boolean;
	maxHeightOrderDetail?: string;
	includePenButtonInOrderDetail?: boolean;
	placeholder?: string;
	includeContactInfo?: boolean;
	includeCloseButtonInOrderDetail?: boolean;
	orderIsVisit?: boolean;
	fetchDataAfterBooking?: boolean;
	orderDetailTitle?: ReactNode | string;
	orderDetailInfoTitle?: string;
	softDesign?: boolean;
}
