import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';

import { TopButtonsContainer } from './styles';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC } from 'react';
import { OrderDetailHeaderProps } from './types';

export const OrderDetailHeader: FC<OrderDetailHeaderProps> = ({
    includeCloseButton,
    includePenButton,
    title,
    open,
    close
}) => {
    return (
        <TopButtonsContainer $colorVariant={'default'}>
            <div>
                {typeof title === 'string' ? (
                    <Typography colorVariant={'main'}>{title}</Typography>
                ) : (
                    title
                )}
            </div>
            <Flex>
                {includePenButton && <PenIconButton onClick={open} />}
                {includeCloseButton && <CloseIconButton onClick={close} />}
            </Flex>
        </TopButtonsContainer>
    );
};
