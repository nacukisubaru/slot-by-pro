import time from 'assets/icons/time-icon.svg';
import { Img } from 'shared/ui/imgStyledComponent';

type TimeIconProps = {
	size?: 'small' | 'verySmall' | 'medium' | 'large' | 'giant';
};

export const TimeIcon: React.FC<TimeIconProps> = ({ size }) => {
	return <Img role="image" src={time} $size={size} />;
};
