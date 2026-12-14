export type role = "USER" | "ADMIN" | undefined

export interface userInfo{
    userId:string | undefined,
    role:role,
}