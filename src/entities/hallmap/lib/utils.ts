export const getStageFreeSpaceByMedia = () => {
    const media = window.matchMedia;
    if (media("(min-width: 768px) and (max-width: 1024px)").matches) {
        return 270;
    }

    return 420;
}