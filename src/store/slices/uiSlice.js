import { createSlice } from '@reduxjs/toolkit';
import { DARK_THEME_KEY, ROLE_KEY } from '../../utils/constants';

const loadDarkMode = () => localStorage.getItem(DARK_THEME_KEY) !== 'false';

const loadRole = () => localStorage.getItem(ROLE_KEY) || 'admin';

const initialState = {
  darkMode: loadDarkMode(),
  role: loadRole(),
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem(DARK_THEME_KEY, String(state.darkMode));
    },
    setRole: (state, action) => {
      state.role = action.payload;
      localStorage.setItem(ROLE_KEY, action.payload);
    },
  },
});

export const { toggleDarkMode, setRole } = uiSlice.actions;

export default uiSlice.reducer;
