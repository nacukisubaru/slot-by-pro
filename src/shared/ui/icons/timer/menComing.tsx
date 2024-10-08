import timer from 'assets/icons/timer-icon.svg';
import { Img } from 'shared/ui/imgStyledComponent';

type TimerIconProps = {
	size?: 'small' | 'verySmall' | 'medium' | 'large' | 'giant';
};

export const TimerIcon: React.FC<TimerIconProps> = ({ size }) => {
	return <Img role="image" src={timer} $size={size} />;
};
