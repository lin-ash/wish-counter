import type { ImportedWish } from "./api";

export function saveAuthUrl(url: string) {
    localStorage.setItem("authUrl", url);
}

export function getAuthUrl(): string | null {
    return localStorage.getItem("authUrl");
}

export function saveWishes(wishes: ImportedWish[]) {
    localStorage.setItem("wishes", JSON.stringify(wishes));
}

export function getWishes(): ImportedWish[] {
    const data = localStorage.getItem("wishes");
    return data ? JSON.parse(data) : [];
}

export function clearWishes() {
    localStorage.removeItem("wishes");
}