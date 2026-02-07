import { useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import SearchBar from './components/SearchBar'


export default function App() {
const [editing, setEditing] = useState(null)
const [search, setSearch] = useState('')


return (
<div style={{ maxWidth: 400, margin: '40px auto' }}>
<h1>📇 Lista de Contatos</h1>
<ContactForm editingContact={editing} setEditing={setEditing} />
<SearchBar value={search} onChange={setSearch} />
<ContactList setEditing={setEditing} search={search} />
</div>
)
}