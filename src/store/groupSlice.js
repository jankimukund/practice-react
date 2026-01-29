import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  groups: [], // Array of { id, name, members: [] }
};

const groupSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {
    createGroup: (state, action) => {
      state.groups.push(action.payload);
    },
    deleteGroup: (state, action) => {
      state.groups = state.groups.filter(grp => grp.id !== action.payload);
    },
    addMemberToGroup: (state, action) => {
      const { groupId, memberName } = action.payload;
      const group = state.groups.find(g => g.id === groupId);
      if (group) {
        group.members.push(memberName);
      }
    }
  },
});

export const { createGroup, deleteGroup, addMemberToGroup } = groupSlice.actions;
export default groupSlice.reducer;
