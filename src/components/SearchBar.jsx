import styled from 'styled-components'


const Input = styled.input`
width: 100%;
padding: 10px;
margin-bottom: 16px;
border-radius: 6px;
border: none;
`


export default function SearchBar({ value, onChange }) {
return (
<Input
placeholder="Buscar contato..."
value={value}
onChange={e => onChange(e.target.value)}
/>
)
}