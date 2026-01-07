export const getAccessToken = () =>
    typeof window !== 'undefined'
        ? localStorage.getItem("access_token")
        : null;

export const setAccessToken = (token:string) => {
    localStorage.setItem("access_token",token);
}

export const removeAccessToken = () => {
    localStorage.removeItem("access_token");
}