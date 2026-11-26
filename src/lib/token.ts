export function getToken() {
  return localStorage.getItem("token") || sessionStorage.getItem("token");
}

export function getUserId(token: string) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id as string;
  } catch {
    return "";
  }
}
