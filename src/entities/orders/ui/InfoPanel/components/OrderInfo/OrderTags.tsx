import { selectTagsForOrderMap, selectTagsForPersonMap } from 'entities/tags';
import { FC, Fragment } from 'react';
import { useAppSelector } from 'shared/lib/store';
import { TagCard } from 'shared/ui/cards/tagCard';
import { MarginBottom, MarginLeft } from './styles';
import { Flex } from 'shared/ui/flex';
import { Typography, withTypographyContainer } from 'shared/ui/typography';

const Title = withTypographyContainer(Typography);

interface OrderTagsProps {
	tags?: string[];
	forOrder?: boolean;
	title?: string;
	textTagPointer?: boolean;
	outputDashInsteadTags?: boolean;
}

export const OrderTags: FC<OrderTagsProps> = ({
	tags,
	forOrder = false,
	title = 'Теги',
	outputDashInsteadTags = false,
}) => {
	const tagsForOrder = useAppSelector(selectTagsForOrderMap);
	const tagsForPerson = useAppSelector(selectTagsForPersonMap);

	return (
		<Fragment>
			{((tags && tags.length > 0) || outputDashInsteadTags) && (
				<MarginBottom>
					<Title mode="small">{title}</Title>
					{outputDashInsteadTags && (tags?.length === 0 || !tags) && (
						<MarginLeft>
							<Typography>—</Typography>
						</MarginLeft>
					)}

					<Flex $wrap="wrap" $gap="6px" $margin="0 0 10px 0">
						{tags?.map(tag => {
							let tagValue;
							if (forOrder) {
								tagValue = tagsForOrder.get(tag);
							} else {
								tagValue = tagsForPerson.get(tag);
							}

							const tagColor = tagValue?.color;

							return (
								<TagCard
									key={tag}
									name={tag}
									border={tagColor}
									outputCloseButton={false}
								/>
							);
						})}
					</Flex>
				</MarginBottom>
			)}
		</Fragment>
	);
};
