import { createAutoamtions, updateAutomationName } from "@/actions/Automations"
import { useMutationData } from "./useMutations"
import { useEffect, useRef, useState } from "react"



export const useCreateAutomation = (id?: string) => {
    const { isPending, mutate } = useMutationData(['create-automation'], () => createAutoamtions(id), 'user-automations')
    return { isPending, mutate }
}

export const useEditAutoamtion = (automationId: string) => {
    const [edit, setedit] = useState(false)
    const inputRef = useRef<HTMLInputElement | null>(null)
    const enableEdit = () => setedit(true)
    const disableEdit = () => setedit(false);
    const { isPending, mutate } = useMutationData(["update-automation"], (data: { name: string }) => updateAutomationName(automationId, { name: data?.name }), "automation-info", disableEdit)

    function handleClickOutside(this: Document, event: MouseEvent) {
        if (inputRef.current && !inputRef.current.contains(event?.target as Node)) {
            if (inputRef.current.value !== "") {
                mutate({ name: inputRef.current.value })
            } else {
                disableEdit()
            }
        }
    }

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [[]])

    return {
        edit, enableEdit, disableEdit, inputRef, isPending
    }
}