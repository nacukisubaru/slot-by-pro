import { FC } from "react";
import { ITypography, Typography } from "shared/ui/typography";
import { BasicCard } from "../basicCard";
import { TagContainer } from "./styles";
import { SmallCloseIconButton } from "shared/ui/buttons/iconButtons/smallCloseButton";

interface TagCardProps {
    name: string,
    border?: string,
    onClick?: () => void,
    outputCloseButton?: boolean,
    background?: string,
    typographyProps?: ITypography
}

export const TagCard: FC<TagCardProps> = ({ 
    name, 
    border, 
    outputCloseButton = true,
    background,
    onClick,
    typographyProps
}) => {
    return (
        <BasicCard fitContent={true} border={border} isRoundedCorners={true} >
            <TagContainer $background={background}>
                <Typography {...typographyProps}>{name}</Typography>
                {outputCloseButton && (
                     <SmallCloseIconButton onClick={onClick} />
                )}
            </TagContainer>
        </BasicCard>
    );
}