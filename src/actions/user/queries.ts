"use server"

import { client } from "@/lib/primsa"

export const findUser = async (clerkId: string) => {
    return await client.user.findUnique({
        where: {
            clerdId: clerkId
        }, include: {
            Subscription: true,
            integration: {
                select: {
                    id: true,
                    token: true,
                    expiresAt: true,
                    name: true
                }
            }
        }
    })
}


export const createUser = async (clerdId: string, firstname: string, lastname: string, email: string) => {
    return await client.user.create({
        data: {
            clerdId,
            email,
            firstname,
            lastname,
            Subscription: {
                create: {}
            }
        }, select: {
            firstname: true,
            lastname: true

        }
    })
}