import { useAnecdotes } from '../hooks/index.js'

const AnecdoteList = () => {
  const { anecdotes, deleteAnecdote } = useAnecdotes()

  const handleDelete = (anecdote) => {
    if (window.confirm(`delete ${anecdote.content}`)) {
      deleteAnecdote(anecdote.id)
    }
  }

  return (
    <div>
      <h2>Anecdotes</h2>
      <ul>
        {anecdotes.map(anecdote => <li key={anecdote.id}>
          {anecdote.content} <button onClick={() => handleDelete(anecdote)}>delete</button>
        </li>)}
      </ul>
    </div>
  )
}

export default AnecdoteList
