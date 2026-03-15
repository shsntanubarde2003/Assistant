import { createSlice } from "@reduxjs/toolkit";

const interactionSlice = createSlice({
  name: "interaction",
  initialState: {
    hcp: "",
    type: "",
    date: "",
    topics: "",
    sentiment: "",
    outcome: "",
    followup: ""
  },
  reducers: {

    setInteraction(state, action) {
      return { ...state, ...action.payload };
    },

    clearInteraction() {
      return {
        hcp: "",
        type: "",
        date: "",
        topics: "",
        sentiment: "",
        outcome: "",
        followup: ""
      };
    }

  }
});

export const { setInteraction, clearInteraction } = interactionSlice.actions;

export default interactionSlice.reducer;