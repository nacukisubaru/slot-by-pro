import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { FC, useEffect, useState } from "react";
import { getTagsForOrder, getTagsForPerson, selectTagsForOrder, selectTagsForPerson, selectTagsForPersonMap } from "entities/tags";
import { Option } from "shared/types"
import { SelectTag } from "shared/ui/select/selectTag";
import { MultiValue } from "react-select";

interface TagsOptionsProps {
    isForOrder?: boolean,
    tagsOptions?: string[],
    onSelect?: (value: MultiValue<unknown>) => void
}

export const TagsOptions: FC<TagsOptionsProps> = ({
    isForOrder = false,
    tagsOptions,
    onSelect
}) => {
    const dispatch = useAppDispatch();
    const [options, setOptions] = useState<Option[]>([]);
    const [values, setValues] = useState<Option[]>([]);
    const [isReadonly, setReadonly] = useState<boolean>(false);

    const tags = useAppSelector(isForOrder ? selectTagsForOrder : selectTagsForPerson);
    const tagsForPerson = useAppSelector(selectTagsForPersonMap);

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
        setReadonly(false);
    }, [tags]);

    useEffect(() => {
        setValues([]);
        setReadonly(false);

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
                }

                option.label = tag;
                options.push(option);
                setReadonly(true);
            });

            setValues(options);
        }
    }, [tagsOptions, isForOrder, tagsForPerson]);

    return <SelectTag
        options={options}
        value={values}
        readonly={isReadonly}
        onSelect={onSelect}
    />;
}