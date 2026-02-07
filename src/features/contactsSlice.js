import { createSlice } from '@reduxjs/toolkit'


const savedContacts = JSON.parse(localStorage.getItem('contacts')) || []


const contactsSlice = createSlice({
name: 'contacts',
initialState: savedContacts,
reducers: {
addContact: (state, action) => {
state.push(action.payload)
},
removeContact: (state, action) => {
return state.filter(contact => contact.id !== action.payload)
},
updateContact: (state, action) => {
const index = state.findIndex(c => c.id === action.payload.id)
if (index !== -1) state[index] = action.payload
},
},
})


export const { addContact, removeContact, updateContact } = contactsSlice.actions
export default contactsSlice.reducer