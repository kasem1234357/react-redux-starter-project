import { createSlice } from "@reduxjs/toolkit";
import { controlState } from "../intialStates/shared";
import { controls_layout_actions } from "../actions/controls";
export type controllSliceType = {
  control:{
    calenderBookingType:string
    sortingBy:{
      column:string,
      order:string
    }
  }
}
const controlSlice = createSlice({
  name: "control",
  initialState: {
     ...controlState
  },
  reducers: {
    ...controls_layout_actions,
  }
})
export const {openShareModel, toggleDateInputPortal, storeWindowPathname, closeShareModel, toggleSystemModel, setInviteLink, changeViewMode, setSortingOption, openSideBar, closeSideBar, toggleSideBar, updatePathQueue, updateNewReadedMsgs, resetNewReadedMsgs, setDragElementInfo } = controlSlice.actions
export default controlSlice.reducer