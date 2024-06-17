export interface IUserCredentials {
    username: string
    password: string
}

export interface IAuthState {
    access: string
    refresh: string
    loading: boolean
    error: any
}

export interface IAuthResponse {
    access: string
    refresh: string
}