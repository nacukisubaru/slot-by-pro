import { Typography, withTypographyContainer } from "shared/ui/typography";
import { MarginBottom } from "../styles";
import { SelectTag } from "shared/ui/select/selectTag";
import { FC, useEffect } from "react";

const Label = withTypographyContainer(Typography);

interface OrderTagsFilterProps {
    tagsOptions: any;
    selectedTagsOptions: any;
    changeTags: any;
}

export const OrderTagsFilter: FC<OrderTagsFilterProps> = ({
    tagsOptions, selectedTagsOptions, changeTags
}) => {
    useEffect(() => {
        console.log({tagsOptions})
    }, [tagsOptions])
    return (
        <MarginBottom>
            <div>
                <Label colorVariant={'main'} isBold={true}>
                    Теги бронирования
                </Label>
                <SelectTag
                    options={tagsOptions}
                    value={selectedTagsOptions}
                    onSelect={changeTags}
                    placeholder="Выберите тэги"
                />
            </div>
        </MarginBottom>
    );
}