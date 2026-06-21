import { useState, useEffect } from 'react'
import anecdoteService from '../services/anecdotes.js'

export const useField = (type) => {
  const [value, setValue] = useState('')

  const onChange = (event) => {
    setValue(event.target.value)
  }

  return {
    type,
    value,
    onChange
  }
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  useEffect(() => {
    anecdoteService.getAll().then(data => setAnecdotes(data))
  }, [])

  const addAnecdote = async (anecdote) => {
    try {
      await anecdoteService.createNew(anecdote)
      setAnecdotes(anecdotes.concat({ ...anecdote, id: Math.round(Math.random() * 10000) }))
    } catch (error) {
      console.log(`error: ${error}`)
    }
  }

  const deleteAnecdote = async (id) => {
    await anecdoteService.remove(id)
    setAnecdotes(anecdotes.filter(a => a.id === id ? null : a))
  }

  return {
    anecdotes,
    addAnecdote,
    deleteAnecdote
  }
}
