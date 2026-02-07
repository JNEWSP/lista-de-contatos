import { useSelector, useDispatch } from 'react-redux'
import ContactItem from './ContactItem'
import { removeContact } from '../features/contactsSlice'


export default function ContactList({ setEditing, search }) {
const contacts = useSelector(state => state.contacts)
const dispatch = useDispatch()


const filtered = contacts.filter(contact =>
contact.name.toLowerCase().includes(search.toLowerCase())
)


return (
<div>
{filtered.map(contact => (
<ContactItem
key={contact.id}
contact={contact}
onEdit={setEditing}
onRemove={id => dispatch(removeContact(id))}
/>
))}
</div>
)
}