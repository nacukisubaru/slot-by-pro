import {
	resetTables,
	selectHallmapConflictedTables,
	selectHallmapSelectedTables,
} from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { TagCard } from 'shared/ui/cards/tagCard';
import { Container } from './styles';
import { Flex } from 'shared/ui/flex';
import { LabelText } from 'shared/ui/label';
import { Table } from 'shared/lib/core';
import { useEffect, useState } from 'react';
import { Typography } from 'shared/ui/typography';

const MAX_BIG_RESOURCES = 5;

export const ResourcesPanel = () => {
	const confictedTables = useAppSelector(selectHallmapConflictedTables);
	const selectedResources = useAppSelector(selectHallmapSelectedTables);
	const [resources, setSelectedResources] = useState<Table[]>([]);
	const [labelText, setLabelText] = useState('Выбранные столы');
	const dispatch = useAppDispatch();

	const showBigResources = resources.length <= MAX_BIG_RESOURCES;

	const deleteResource = (table: Table) => {
		table.deselect();
	};

	useEffect(() => {
		setSelectedResources(selectedResources);
	}, [selectedResources, confictedTables]);

	useEffect(() => {
		if (selectedResources.length) {
			setSelectedResources(selectedResources);
			setLabelText('Выбранные столы');
		} else {
			setLabelText('Не выбраны столы');
		}
	}, [selectedResources]);

	useEffect(() => {
		dispatch(resetTables());
	}, [dispatch]);

	return (
		<Container $showBigResources={showBigResources}>
			<Flex $direction="column" $alignItems="center" $padding="4px 8px">
				{selectedResources.length ? (
					<LabelText>{labelText}</LabelText>
				) : (
					<Typography
						mode="h2"
						colorVariant="danger"
						isBold
						style={{ marginTop: '24px' }}
					>
						{labelText}
					</Typography>
				)}
				<Flex $wrap="wrap" $gap="4px">
					{resources.map(resource => {
						return (
							<TagCard
								key={resource.options.name}
								name={resource.options.name}
								typographyProps={{
									mode: showBigResources ? 'h1' : 'medium',
								}}
								onClick={() => {
									deleteResource(resource);
								}}
								border={
									resource.isSelected && !resource.isActive
										? 'red'
										: ''
								}
							/>
						);
					})}
				</Flex>
			</Flex>
		</Container>
	);
};
