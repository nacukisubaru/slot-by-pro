import { FC } from "react";
import { TabElement, TabsPanelContainer, TabsWrapper } from "./styles";
import { TabProps, TabsPanelProps, TabsProps } from "shared/types/tabsTypes";

export const Tabs: FC<TabsProps> = ({children, styles}) => {
    return (
        <TabsWrapper $margin={styles?.tabwrapperMargin}>{children}</TabsWrapper>
    );
}

export const Tab: FC<TabProps> = ({children, currentTab, value, onClick}) => {

    const clickByTab = () => {
        onClick(value);
    }

    return (
        <TabElement 
            $isHighlighted={currentTab === value ?? true} 
            onClick={clickByTab}
        >
            {children}
        </TabElement>
    );
}

export const TabPanel: FC<TabsPanelProps> = ({value, state, children}) => {
    return (
        <TabsPanelContainer>
            {value === state && (
                <>{children}</>
            )}
        </TabsPanelContainer>
    );
}