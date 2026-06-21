import { useState } from 'react'
import AnecdoteForm from './AnecdoteForm.jsx'

const CreateNew = () => {
  const [formKey, setFormKey] = useState(0)

  return (
    <div>
      <AnecdoteForm key={formKey} />
      <button type="button" onClick={() => setFormKey(k => k + 1)}>reset</button>
    </div>
  )
}

export default CreateNew
