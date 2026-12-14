"use server"

import { cookies } from "next/headers"; 

export async function getAccessToken(): Promise<string | undefined> {
  if (typeof window === "undefined") {
    // Server
    const cookieStore = await cookies();
    return cookieStore.get("accessToken")?.value;
  }
  // Client – read from cookie or memory
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith("accessToken="))
    ?.split("=")[1];
}

export async function getRefreshToken(): Promise<string | undefined> {
  if (typeof window === "undefined") {
    // Server
    const cookieStore = await cookies();
    return cookieStore.get("refreshToken")?.value;
  }
  // Client – read from cookie or memory
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith("refreshToken="))
    ?.split("=")[1];
}



export async function setAccessToken(token: string) {
  

  const cookieStore =await cookies();
  cookieStore.set("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60* 15,
  });
}

export async function setRefreshToken(tokenName:string,token: string) {
 

  const cookieStore =await cookies();
  cookieStore.set(tokenName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60* 60 * 24 * 7, // 7 days
  });
}

export async function removeRefreshToken(){
  const cookieStore = await cookies();
  cookieStore.delete("refreshToken");
}

export async function removeAccessToken(){
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
  
}