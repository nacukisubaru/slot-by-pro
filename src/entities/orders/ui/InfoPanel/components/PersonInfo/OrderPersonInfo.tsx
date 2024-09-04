import { BasicCard } from 'shared/ui/cards/basicCard';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { FC } from 'react';
import { OrderPersonInfoProps } from '../../types/props';
import { Content, SubContent } from './styles';
import { OrderPersonNotes } from './OrderPersonNotes';

const EnhancedTypography = withTypographyContainer(Typography);

export const OrderPersonInfo: FC<OrderPersonInfoProps> = ({ person }) => {
	return (
		<BasicCard>
			<Content>
				<SubContent>
					<EnhancedTypography mode="small">Имя</EnhancedTypography>
					<EnhancedTypography isBold={true}>
						{person.name}
					</EnhancedTypography>
				</SubContent>

				<SubContent>
					<EnhancedTypography mode="small">
						Номер телефона
					</EnhancedTypography>
					<EnhancedTypography isBold={true}>
						{person.phone}
					</EnhancedTypography>
				</SubContent>

				<OrderPersonNotes person={person} variant={'main'} />
			</Content>
		</BasicCard>
	);
};
