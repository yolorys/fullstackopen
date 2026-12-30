import { useState, useEffect } from 'react'
import axios from 'axios'

const Form = ({ addPerson, newName, handleNameChange, newNumber, handleNumberChange }) => {
  return (
    <form onSubmit={addPerson}>
        <div>
          name: <Input newValue={newName} handleValueChange={handleNameChange}/>
        </div>
        <div>
          number: <Input newValue={newNumber} handleValueChange={handleNumberChange}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
    </form>
  )
}

const Input = ({ newValue, handleValueChange }) => {
  return <input value={newValue} onChange={handleValueChange}/>
}

const Contact = ({ person }) => {
  return <p>{person.name} {person.number}</p>
}

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const hook = () => {
    axios
    .get('http://127.0.0.1:3001/persons')
    .then(response => {
      setPersons(response.data)
    })
  }

  useEffect(hook, [])

  const addPerson = (event) => {
    event.preventDefault()
    setPersons(persons.concat({ name: newName, id: newName, number: newNumber }))
    setNewName('')
    setNewNumber('')
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  if (persons.some(person => person.name === newName)) {
    alert(`${newName} is already added to phonebook. Refresh the page to add someone else`)
  }
  
  else {
    return (
    <div>
      <h2>Phonebook</h2>
      <h2>Add a new</h2>
      <Form addPerson={addPerson} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange}/>
      <h2>Numbers</h2>
      <div>
        {persons.map(person => <Contact key={person.id} person={person}/>)}
      </div>
    </div>
    )
  }
}

export default App