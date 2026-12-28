interface Contact {
  id: number
  name: string
}

interface DetailsProps {
  contacts: Contact[]
}

const Details = ({ contacts }: DetailsProps) => {
  return (
    <ul>
      {contacts.map((contact) => (
        <li key={contact.id}>{contact.name}</li>
      ))}
    </ul>
  )
}

export default Details
