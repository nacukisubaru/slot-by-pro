import guests from 'assets/icons/Guests.svg';
import { Img } from 'shared/ui/imgStyledComponent';

type GuestsIconProps = {
	size?: 'small' | 'verySmall' | 'medium' | 'large' | 'giant';
};

export const GuestsIcon: React.FC<GuestsIconProps> = ({ size }) => {
	return <Img role="image" src={guests} $size={size} />;
};
