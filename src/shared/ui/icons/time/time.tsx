import time from 'assets/icons/time-icon.svg';
import { Img, ImgSize } from 'shared/ui/imgStyledComponent';

type TimeIconProps = {
	size?: ImgSize;
};

export const TimeIcon: React.FC<TimeIconProps> = ({ size }) => {
	return <Img role="image" src={time} $size={size} />;
};
