"use server"

import { client } from "@/lib/primsa";

export const createAutoamtion = async (clerkId: string | undefined, id?: string) => {

    return await client.user.update({
        where: {
            clerdId: clerkId
        }, data: {
            automations: {
                create: {
                    ...(id && { id: id })
                }
            }
        }
    })
}

export const getAutomations = async (clerkId: string) => {
    return await client.user.findUnique({
        where: {
            clerdId: clerkId
        }, select: {
            automations: {
                orderBy: {
                    createdAt: "desc"
                }, include: {
                    keywords: true,
                    listener: true
                }
            },
        }
    })
}

export const findAutomation = async (id: string) => {
    return client.automations.findUnique({
        where: {
            id
        }, include: {
            keywords: true,
            posts: true,
            listener: true,
            trigger: true,
            User: {
                select: {
                    Subscription: true,
                    integration: true
                }
            }
        }
    })
}


export const updateAutomation = async (id: string, update: {
    name?: string,
    active?: boolean
}) => {
    return await client.automations.update({
        where: {
            id
        },
        data: {
            name: update?.name,
            active: update?.active
        }
    })
}