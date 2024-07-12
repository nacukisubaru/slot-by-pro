
import { FC } from "react";
import { GuestsPanelProps } from "../types/components";
import { Panel } from "../styles/panel";

export const GuestsPanel: FC<GuestsPanelProps> = ({ children }) => {
    return (
        <Panel id="guests-panel">
            {children}
        </Panel>
    );
}