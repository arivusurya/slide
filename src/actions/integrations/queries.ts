"use server"

import { client } from "@/lib/primsa"


export const updateIntgreations = async (token: string, expire: Date, id: string) => {
    return await client.intergrations.update({
        where: {
            id: id
        }, data: {
            token,
            expiresAt: expire
        }
    })
}