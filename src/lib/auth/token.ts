export const getAccessToken = () =>
    typeof window !== 'undefined'
        ? localStorage.getItem("userdetails")
        : null;

export const setAccessToken = (token:string) => {
    localStorage.setItem("userdetails",token);
}

export const removeAccessToken = () => {
    localStorage.removeItem("userdetails");
}