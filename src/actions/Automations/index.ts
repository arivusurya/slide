"use server"


import { onCurrentUser } from "../user";
import { createAutoamtion, findAutomation, getAutomations, updateAutomation } from "./queries";

export const createAutoamtions = async (id?: string) => {
    const user = await onCurrentUser();
    try {
        const create = await createAutoamtion(user?.id, id)
        if (create) return { status: 200, data: "Automation created" }
        return { status: 404, data: "No automations found" };
    } catch (e) {
        return { status: 500, data: "Internal Server Error" }
    }
}

export const getAllAutomations = async () => {
    const user = await onCurrentUser();
    try {
        const automations = await getAutomations(user.id)

        if (automations) return { status: 200, data: automations.automations }
        return { status: 404, data: [] }
    } catch (error) {
        return { status: 500, data: [] }
    }
}

export const getAutomationInfo = async (id: string) => {
    const user = await onCurrentUser()

    try {
        const automations = await findAutomation(id)
        if (automations) return { status: 200, data: automations }
        return { status: 404 }
    } catch (error) {
        return { status: 500 }
    }

}


export const updateAutomationName = async (id: string, data: { name?: string, active?: boolean, automation?: string }) => {
    const user = onCurrentUser();
    try {
        const update = await updateAutomation(id, data)
        if (update) return { status: 200, data: "Automation successfully updated" }
        return { status: 404, data: "Oops! could not find the  automations" }
    } catch (error) {
        return { status: 500, data: "Oops! something went wrong" }
    }

}