export function capitalizeFirstLetter(string: string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

export const unmaskPhone = (maskedPhone: string): string => {
    if (!maskedPhone) {
        return '';
    }

    return maskedPhone.replace(/[^\d+]/g, '');
};