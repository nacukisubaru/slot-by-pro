import { SECONDARY_BG_COLOR } from "shared/consts";
import { TagCard } from "shared/ui/cards/tagCard";
import { Flex } from "shared/ui/flex";
import { GridTable } from "shared/ui/gridTable";

export const OrderList = () => {

    const rows = [
        {
            header: 'header',
            list: [
                [
                    <Flex $direction="column">
                        <div>
                            {'Семён Алексеев'}
                        </div>
                        <div>
                            {'+7 (999) 444-20-48'}
                        </div>
                    </Flex>,
                    <div>{'18:00 – 20:00'}</div>,
                    <div>{'6'}</div>,
                    <div>
                        <Flex $gap="5px">
                            <TagCard name={'86'} background={SECONDARY_BG_COLOR} outputCloseButton={false} />
                            <TagCard name={'87'} background={SECONDARY_BG_COLOR} outputCloseButton={false} />
                            <TagCard name={'88'} background={SECONDARY_BG_COLOR} outputCloseButton={false} />
                        </Flex>
                    </div>,
                    <Flex $gap="5px">
                        <TagCard key={'День рождения'} name={'День рождения'} border={'red'} outputCloseButton={false} />
                        <TagCard key={'Постное меню'} name={'Постное меню'} border={'green'} outputCloseButton={false} />
                        <TagCard key={'Постное меню'} name={'Постное меню'} border={'green'} outputCloseButton={false} />
                    </Flex>,
                    <div>{'Облачко'}</div>,
                ],
                [
                    <Flex $direction="column">
                        <div>
                            {'Семён Алексеев'}
                        </div>
                        <div>
                            {'+7 (999) 444-20-48'}
                        </div>
                    </Flex>,
                    <div>{'18:00 – 20:00'}</div>,
                    <div>{'6'}</div>,
                    <div>{'Столы'}</div>,
                    <Flex $gap="5px">
                        <TagCard key={'День рождения'} name={'День рождения'} border={'red'} outputCloseButton={false} />
                        <TagCard key={'Постное меню'} name={'Постное меню'} border={'green'} outputCloseButton={false} />

                    </Flex>,
                    <div>{'Облачко'}</div>,
                ],
            ]
        },
        {
            header: 'header',
            list: [
                [
                    <Flex $direction="column">
                        <div>
                            {'Семён Алексеев'}
                        </div>
                        <div>
                            {'+7 (999) 444-20-48'}
                        </div>
                    </Flex>,
                    <div>{'18:00 – 20:00'}</div>,
                    <div>{'6'}</div>,
                    <div>{'Столы'}</div>,
                    <Flex $gap="5px">
                        <TagCard key={'День рождения'} name={'День рождения'} border={'red'} outputCloseButton={false} />
                        <TagCard key={'Постное меню'} name={'Постное меню'} border={'green'} outputCloseButton={false} />
                        <TagCard key={'Постное меню'} name={'Постное меню'} border={'green'} outputCloseButton={false} />
                    </Flex>,
                    <div>{'Облачко'}</div>,
                ],
                [
                    <Flex $direction="column">
                        <div>
                            {'Семён Алексеев'}
                        </div>
                        <div>
                            {'+7 (999) 444-20-48'}
                        </div>
                    </Flex>,
                    <div>{'18:00 – 20:00'}</div>,
                    <div>{'6'}</div>,
                    <div>{'Столы'}</div>,
                    <Flex $gap="5px">
                        <TagCard key={'День рождения'} name={'День рождения'} border={'red'} outputCloseButton={false} />
                        <TagCard key={'Постное меню'} name={'Постное меню'} border={'green'} outputCloseButton={false} />
                        <TagCard key={'Постное меню'} name={'Постное меню'} border={'green'} outputCloseButton={false} />
                    </Flex>,
                    <div>{'Облачко'}</div>,
                ],
            ]
        },
    ];
    //grid-template-columns: 5fr 5fr 1fr 2fr 5fr 1fr;
    return (
        <GridTable
            rows={rows}
            gridSettings={{
                moreSpaceForLastColumn: false,
                columnSize: 8
            }}
            specificColumnSizes={[
                { index: 3, size: 2 },
                { index: 5, size: 26 }
            ]}
            isLoading={false}
            error={undefined}
        />
    );
}