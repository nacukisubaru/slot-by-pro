import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { FC, useEffect, useState } from "react";
import { getTagsForOrder, getTagsForPerson, selectTagsForOrder, selectTagsForPerson } from "entities/tags";
import { Option } from "shared/types"
import { SelectTag } from "shared/ui/select/selectTag";

interface TagsOptionsProps {
    isForOrder?: boolean
}

export const TagsOptions: FC<TagsOptionsProps> = ({
    isForOrder = false
}) => {
    const dispatch = useAppDispatch();
    const [options, setOptions] = useState<Option[]>([]);
    const tags = useAppSelector(isForOrder ? selectTagsForOrder : selectTagsForPerson);

    useEffect(() => {
        if (!tags.length) {
            if (isForOrder) {
                dispatch(getTagsForOrder());
            } else {
                dispatch(getTagsForPerson());
            }
        }
    }, [dispatch, tags, isForOrder]);

    useEffect(() => {
        setOptions(tags.map(tag => {
            return {value: tag.color, label: tag.name};
        }));
    }, [tags]);

    return <SelectTag options={options} />;
}