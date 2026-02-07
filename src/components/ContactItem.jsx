import styled from 'styled-components'


const Card = styled.div`
background: #1e293b;
padding: 12px;
border-radius: 8px;
margin-bottom: 10px;
`


const Button = styled.button`
margin-right: 6px;
padding: 6px 10px;
border: none;
border-radius: 4px;
cursor: pointer;
`


export default function ContactItem({ contact, onEdit, onRemove }) {
return (
<Card>
<p><strong>Nome:</strong> {contact.name}</p>
<p><strong>Email:</strong> {contact.email}</p>
<p><strong>Telefone:</strong> {contact.phone}</p>
<Button onClick={() => onEdit(contact)}>Editar</Button>
<Button onClick={() => onRemove(contact.id)}>Remover</Button>
</Card>
)
}