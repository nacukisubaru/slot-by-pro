interface FormatTimeObject {
    hours: string
    minutes: string
    time: string
}

interface FormatTimeParams {
    time?: string
    day?: Date
    byUtc?: boolean
}