import { FC } from "react";
import { Typography } from "shared/ui/typography";
import { BasicCard } from "../basicCard";
import { TagContainer } from "./styles";
import { SmallCloseIconButton } from "shared/ui/buttons/iconButtons/smallCloseButton";

interface TagCardProps {
    name: string,
    border?: string,
    onClick?: () => void
}

export const TagCard: FC<TagCardProps> = ({ name, border, onClick }) => {
    return (
        <BasicCard fitContent={true} border={border} >
            <TagContainer>
                <Typography>{name}</Typography>
                <SmallCloseIconButton onClick={onClick} />
            </TagContainer>
        </BasicCard>
    );
}