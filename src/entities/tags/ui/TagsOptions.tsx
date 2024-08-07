import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { FC, useEffect, useState } from "react";
import { getTagsForOrder, getTagsForPerson, selectTagsForOrder, selectTagsForOrderMap, selectTagsForPerson, selectTagsForPersonMap } from "entities/tags";
import { Option } from "shared/types"
import { SelectTag } from "shared/ui/select/selectTag";
import { MultiValue } from "react-select";

interface TagsOptionsProps {
    isForOrder?: boolean,
    tagsOptions?: string[],
    onSelect?: (value: MultiValue<Option>) => void,
    readonly?: boolean
}

export const TagsOptions: FC<TagsOptionsProps> = ({
    isForOrder = false,
    tagsOptions,
    onSelect,
    readonly = false
}) => {
    const dispatch = useAppDispatch();
    const [options, setOptions] = useState<Option[]>([]);
    const [values, setValues] = useState<Option[]>([]);

    const tags = useAppSelector(isForOrder ? selectTagsForOrder : selectTagsForPerson);
    const tagsForPerson = useAppSelector(selectTagsForPersonMap);
    const tagsForOrder = useAppSelector(selectTagsForOrderMap);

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
            return { value: tag.color, label: tag.name };
        }));
    }, [tags]);

    useEffect(() => {
        setValues([]);
        if (tagsOptions) {
            const options: Option[] = [];
            tagsOptions.forEach((tag) => {
                const option: Option = {
                    value: "",
                    label: ""
                };

                if (!isForOrder) {
                    const value = tagsForPerson.get(tag);
                    if (value) {
                        option.value = value;
                    }
                } else {
                    const value = tagsForOrder.get(tag);
                    if (value) {
                        option.value = value;
                    }
                }

                option.label = tag;
                options.push(option);
            });

            setValues(options);
        }
    }, [tagsOptions, isForOrder, tagsForPerson]);

    const select = (value:  MultiValue<unknown>) => {
        onSelect && onSelect(value as  MultiValue<Option>);
    }

    return <SelectTag
        options={options}
        value={values}
        readonly={readonly}
        onSelect={select}
    />;
}