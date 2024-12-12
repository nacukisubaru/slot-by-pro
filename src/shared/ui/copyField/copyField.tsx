import React, { ReactNode, useState } from 'react';
import { CopiedTooltip, CopyWrapper } from './styles';
import copy from 'copy-to-clipboard';

type Props = {
    children: ReactNode;
    value: string;
}

export const CopyField: React.FC<Props> = ({ children, value }) => {
    const [copied, setCopied] = useState(false);

    const onClick = () => {
        copy(value)
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 1000)
    }

    return <CopyWrapper onClick={onClick}>
        {copied && <CopiedTooltip>Скопировано</CopiedTooltip>}
        {children}
    </CopyWrapper>
}