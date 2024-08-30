import { Order } from "entities/orders";
import { FC } from "react";
import { formatWithLocale } from "shared/lib/datepicker";
import { Typography } from "shared/ui/typography";

export const OrderVisitDate: FC<{ order: Order }> = ({ order }) => {
    return (
        <Typography>
            {formatWithLocale(new Date(order.dt_start), 'dd.MM.yyyy')}
        </Typography>  
    );
}