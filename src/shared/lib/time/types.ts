export interface FormatTimeObject {
    hours: string
    minutes: string
    time: string
    timeWithSec: string
}

export interface FormatTimeParams {
    time?: string
    day?: Date
    byUtc?: boolean
}