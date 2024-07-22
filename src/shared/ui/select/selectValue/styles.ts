import { MAIN_COLOR, SECONDARY_BG_COLOR, TEXT_COLOR } from "shared/consts";

export const selectStyles = { 
    control: (provided: any) => ({ ...provided, border: 'none', borderRadius: '24px', background: '#FFFFFF' }), 
    dropdownIndicator: (provided: any) => ({ ...provided, color: MAIN_COLOR }), 
    option: (provided: any, state: any) => ({ ...provided, backgroundColor: state.isSelected ? SECONDARY_BG_COLOR : 'white', color: TEXT_COLOR, borderRadius: '24px'}),
    menu: (provided: any, state: any) => ({...provided,  borderRadius: '24px', display: 'flex', justifyContent: 'center', height: '15vh'}),
    menuList: (provided: any, state: any) => ({...provided,  borderRadius: '24px', textAlign: 'center', width: '50%'})
};