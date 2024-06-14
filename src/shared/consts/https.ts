// export const HTTP_HOST = window.API_URL ? `https://${window.API_URL}` : `https://${import.meta.env.VITE_API_URL}`;
// export const WS_HOST = window.API_URL ? `wss://${window.API_URL}` : `ws://${import.meta.env.VITE_API_URL}`;
export const HOST = window.location.protocol + "//" + window.location.host;