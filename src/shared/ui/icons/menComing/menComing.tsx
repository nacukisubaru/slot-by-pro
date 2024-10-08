import menComing from 'assets/icons/men-coming-icon.svg';
import { Img } from 'shared/ui/imgStyledComponent';

type MenComingIconProps = {
	size?: 'small' | 'verySmall' | 'medium' | 'large' | 'giant';
};

export const MenComingIcon: React.FC<MenComingIconProps> = ({ size }) => {
	return <Img role="image" src={menComing} $size={size} />;
};
