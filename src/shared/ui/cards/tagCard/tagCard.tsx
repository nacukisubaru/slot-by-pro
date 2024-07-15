import { FC } from "react";
import { Typography } from "shared/ui/typography";
import { BasicCard } from "../basicCard";
import { TagContainer } from "./styles";
import { SmallCloseIconButton } from "shared/ui/buttons/iconButtons/smallCloseButton";

interface TagCardProps {
    name: string,
    onClick?: () => void
}

export const TagCard: FC<TagCardProps> = ({ name, onClick }) => {
    return (<BasicCard fitContent={true}>
        <TagContainer>
            <Typography>{name}</Typography>
            <SmallCloseIconButton onClick={onClick} />
        </TagContainer>
    </BasicCard>);
}