import { OrderTagsFilter, useOrderFilter } from "entities/orders";
import { OrderGuestsFilter } from "entities/orders/ui/orderFilters/components/orderGuestsFilter";
import { OrderFilterManager } from "features/orders/orderFilterManager";
import { ModalProvider } from "shared/ui/modal";
import { FilterCard } from "shared/ui/pagination/ui/filterCard";

export const WaitingOrdersFilterPanel = () => {
    const {
		filters,
		tagsOptions,
		selectedTagsOptions,
		changeTags,
		changeParticipantsStart,
		changeParticipantsEnd,
		reset,
	} = useOrderFilter({usePlaces: false, useResources: false});


    return (
		<ModalProvider>
            <FilterCard reset={reset}>
                <OrderGuestsFilter 
                    guestsCountStart={filters.participants_count__gte}
                    guestsCountEnd={filters.participants_count__lte}
                    changeParticipantsStart={changeParticipantsStart}
                    changeParticipantsEnd={changeParticipantsEnd}
                />
                <OrderTagsFilter 
                    tagsOptions={tagsOptions}
                    selectedTagsOptions={selectedTagsOptions}
                    changeTags={changeTags}
                />
            </FilterCard>
			<OrderFilterManager />
		</ModalProvider>
	);
}