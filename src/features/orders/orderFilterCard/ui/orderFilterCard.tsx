import { BasicCard } from 'shared/ui/cards/basicCard';
import { Modal } from 'shared/ui/modal';
import { OrderFilterCardHeader } from './header/orderFilterCardHeader';
import { useEffect, useRef } from 'react';
import { getResources, selectResourcesOptions } from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { SelectTag } from 'shared/ui/select/selectTag';
import { Option } from 'shared/types';
import { MAIN_COLOR } from 'shared/consts';
import {
	ButtonsContainer,
	FiltersContainer,
	GuestsAndTagsFilters,
	InputTextContainer,
	SelectTagsContainer,
} from './styles';
import { InputText } from 'shared/ui/Inputs/Input';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';

export const OrderFilterCard = () => {
	const dispatch = useAppDispatch();
	const resourcesOptions: Option[] = useAppSelector(selectResourcesOptions);
	const initComponentRef = useRef(false);

	useEffect(() => {
		if (!initComponentRef.current) {
			dispatch(getResources());
			initComponentRef.current = true;
		}
	}, [dispatch]);

	return (
		<Modal>
			<div style={{ width: '595px', height: '573px' }}>
				<BasicCard variant={'main'}>
					<OrderFilterCardHeader />
					<FiltersContainer>
						<GuestsAndTagsFilters>
							<Flex $gap="5px" $alignItems="center">
								<InputTextContainer>
									<InputText type="number" />
								</InputTextContainer>
								<Typography mode={'large'}>—</Typography>
								<InputTextContainer>
									<InputText type="number" />
								</InputTextContainer>
							</Flex>
							<SelectTagsContainer>
								<SelectTag
									options={resourcesOptions}
									tagColor={MAIN_COLOR}
								/>
							</SelectTagsContainer>
						</GuestsAndTagsFilters>
						<ButtonsContainer>
							<Flex
								$justify="center"
								$direction="column"
								$gap="10px"
							>
								<ButtonContained>Применить</ButtonContained>
								<ButtonOutlined>Сбросить</ButtonOutlined>
							</Flex>
						</ButtonsContainer>
					</FiltersContainer>
				</BasicCard>
			</div>
		</Modal>
	);
};
