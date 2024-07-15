export const scrollToSlot = (hours: string) => {
    if (hours) {
        console.log(document.getElementById(`hour-${hours}`))
        document.getElementById(`hour-${hours}`)?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}