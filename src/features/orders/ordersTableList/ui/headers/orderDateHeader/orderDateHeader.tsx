import { FC, useEffect, useRef } from 'react';
import { Typography } from 'shared/ui/typography';
import { MarginBottom, CardContent } from './styles';

export const OrderDateHeader: FC<{ date: string }> = ({ date }) => {
	const ref = useRef();

	const observer = new IntersectionObserver(
		([e]) =>
			e.target.classList.toggle('is-pinned', e.intersectionRatio < 1),
		{ threshold: [1] },
	);

	useEffect(() => {
		if (ref.current) {
			observer.observe(ref.current);
		}
		//eslint-disable-next-line
	}, [ref.current]);

	return (
		<MarginBottom ref={ref as any}>
			<CardContent>
				<Typography
					colorVariant="main"
					isBold={true}
					id={`date-header-${date}`}
					mode="large"
				>
					{date}
				</Typography>
			</CardContent>
		</MarginBottom>
	);
};
