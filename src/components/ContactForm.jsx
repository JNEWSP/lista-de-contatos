import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addContact, updateContact } from '../features/contactsSlice'
import styled from 'styled-components'
import { v4 as uuid } from 'uuid'


const Form = styled.form`
background: #1e293b;
padding: 16px;
border-radius: 8px;
margin-bottom: 20px;
`


const Input = styled.input`
width: 100%;
padding: 10px;
margin-bottom: 10px;
border-radius: 6px;
border: none;
`


const Button = styled.button`
width: 100%;
padding: 10px;
background: #38bdf8;
border: none;
border-radius: 6px;
font-weight: bold;
cursor: pointer;
`


export default function ContactForm({ editingContact, setEditing }) {
const dispatch = useDispatch()


const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [phone, setPhone] = useState('')


useEffect(() => {
if (editingContact) {
setName(editingContact.name)
setEmail(editingContact.email)
setPhone(editingContact.phone)
}
}, [editingContact])


function handleSubmit(e) {
e.preventDefault()


const contact = {
id: editingContact?.id || uuid(),
name,
email,
phone,
}


editingContact
? dispatch(updateContact(contact))
: dispatch(addContact(contact))


setName('')
setEmail('')
setPhone('')
setEditing(null)
}


return (
<Form onSubmit={handleSubmit}>
<Input placeholder="Nome completo" value={name} onChange={e => setName(e.target.value)} />
<Input placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} />
<Input placeholder="Telefone" value={phone} onChange={e => setPhone(e.target.value)} />
<Button>{editingContact ? 'Salvar alterações' : 'Adicionar contato'}</Button>
</Form>
)
}