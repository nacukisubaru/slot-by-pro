import { MAIN_COLOR, SECONDARY_BG_COLOR, TEXT_COLOR } from "shared/consts";

export const selectStyles = { 
    control: (provided: any) => ({ ...provided, border: 'none', borderRadius: '24px', background: '#FFFFFF' }), 
    dropdownIndicator: (provided: any) => ({ ...provided, color: MAIN_COLOR }), 
    option: (provided: any, state: any) => ({ ...provided, 
        backgroundColor: state.isSelected ? MAIN_COLOR : 'white', 
        color: state.isSelected ? 'white' : 
        TEXT_COLOR, borderRadius: '24px', 
        padding: '2px',
        '&:hover': {
            backgroundColor: state.isSelected ? MAIN_COLOR : SECONDARY_BG_COLOR,
            cursor: 'pointer'
        },
        marginBottom: '12px'
    }),
    menu: (provided: any, state: any) => ({
        ...provided,  
        borderRadius: '24px', 
        display: 'flex', 
        justifyContent: 'center', 
        height: '15vh', boxShadow: '0 4px 12px #2D53C84D'
    }),
    menuList: (provided: any, state: any) => ({...provided,  borderRadius: '24px', textAlign: 'center', width: '70%', paddingTop: '12px' })
};