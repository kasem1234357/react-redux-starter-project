
import type { UserSliceType } from "../../slices/userSlice";


export const system_layout_actions = {

  setUser: (state: UserSliceType, action: { payload: any }) => {

    state.user ={ 
      ...state.user,
      ...action.payload};
      //@ts-ignore
      state.isEnableRole = true
      localStorage.setItem("isEnabledRules", "true");
  },

  setStatus: (state: UserSliceType, action: { payload: any }) => {
    state.status = action.payload;
  },
  setDictonary: (state: UserSliceType, action: { payload: any }) => {
    state.dictionary = action.payload;
  },
  setTimeFormat: (state: UserSliceType, action: { payload: any }) => {
    state.timeFormat = action.payload;
  },
  setLang: (state: UserSliceType['user'], action: { payload: any }) => {
    state.lang = action.payload;
  },
  resetUser: (state: any) => {
  state.user = {};
  state.status = "idle";
  state.clubs = [];
  state.selectedClub = 0;
  state.id = '';
  state.notification = true;
  state.timeFormat = 12;
  state.lang = 'en';
  state.darkMode = 'false';
  state.auth = false;
  state.loading = true;
  state.isEnableRole = false;
  state.error = null;
}
  // setId: (state, action) => {
  //   state.user.id = action.payload;
  // },
  // setNotification: (state, action) => {
  //   state.user.notification = action.payload;
  // },
  // setDarkMode: (state, action) => {
  //   state.user.darkMode = action.payload;
  // },
  // setAuth: (state, action) => {
  //   state.user.auth = action.payload;
  // },
  // setLoading: (state, action) => {
  //   state.user.loading = action.payload;
  // },
  // setError: (state, action) => {
  //   state.user.error = action.payload;
  // },
};
