import { selectOrderId } from 'entities/orders';
import { selectPersonId } from 'entities/person';
import { selectTagsForOrderMap, selectTagsForPersonMap } from 'entities/tags';
import { FC, useEffect, useState } from 'react';
import { MAIN_COLOR } from 'shared/consts';
import { useAppSelector } from 'shared/lib/store';
import { TagCard } from 'shared/ui/cards/tagCard';
import { Flex } from 'shared/ui/flex';

interface TagsProps {
	tags: string[];
	tagsFor: 'person' | 'order';
	currentEntityId: number;
}

export const Tags: FC<TagsProps> = ({
	tags,
	tagsFor = 'order',
	currentEntityId,
}) => {
	const tagsForOrder = useAppSelector(selectTagsForOrderMap);
	const tagsForPerson = useAppSelector(selectTagsForPersonMap);

	const selectedOrderId = useAppSelector(selectOrderId);
	const selectedPersonId = useAppSelector(selectPersonId);

	const [selectedEntityId, setSelectedId] = useState(0);
	const [tagsMap, setTagsMap] = useState<Map<string, string> | undefined>();

	useEffect(() => {
		if (tagsFor === 'order') {
			setTagsMap(tagsForOrder);
		} else {
			setTagsMap(tagsForPerson);
		}
	}, [tagsFor, tagsForOrder, tagsForPerson]);

	useEffect(() => {
		if (tagsFor === 'person') {
			setSelectedId(selectedPersonId);
		}
	}, [selectedPersonId, tagsFor]);

	useEffect(() => {
		if (tagsFor === 'order') {
			setSelectedId(selectedOrderId);
		}
	}, [selectedOrderId, tagsFor]);

	return (
		<Flex $gap="5px" $wrap="wrap" $cursor="pointer">
			{tags.map((tag, index) => {
				if (index > 3) {
					return;
				}
				return (
					<TagCard
						key={tag}
						name={index === 3 ? `+${String(tags.length - 3)}` : tag}
						variant={index === 3 ? 'secondary' : 'default'}
						border={
							index !== 3
								? tagsMap?.get(tag)
								: selectedEntityId === currentEntityId
								? MAIN_COLOR
								: 'none'
						}
						outputCloseButton={false}
						typographyProps={{
							colorVariant:
								index === 3 &&
								selectedEntityId !== currentEntityId
									? 'main'
									: 'default',
							isBold: index === 3,
							pointer: true,
						}}
					/>
				);
			})}
		</Flex>
	);
};
