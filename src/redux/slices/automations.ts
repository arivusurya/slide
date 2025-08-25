import { duplicateValidation } from "@/lib/utils";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
type IntialStateTriggerProp = {
    trigger?: {
        type?: "COMMENT" | "DM",
        keyword?: string
        types?: string[]
        keywords?: string[]
    }

}

const initialState: IntialStateTriggerProp = {
    trigger: {
        keyword: undefined,
        type: undefined,
        keywords: [],
        types: []

    }
}

export const AUTOMATION = createSlice({
    name: "automation",
    initialState: initialState,
    reducers: {
        TRIGGER: (state, action: PayloadAction<IntialStateTriggerProp>) => {
            state.trigger!.types = duplicateValidation(state?.trigger?.types!, action.payload.trigger?.type!)
            return state
        }
    }
})

export const { TRIGGER } = AUTOMATION?.actions
export default AUTOMATION.reducer