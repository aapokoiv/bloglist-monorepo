import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { Button, colors, Input } from './sharedStyles.js'
import { useUserActions } from '../store.js'

const Form = styled.form`
  background: ${colors.aliceBlue};
  border: 2px solid ${colors.charcoalBrown};
  border-radius: 1rem;
  color: ${colors.charcoalBrown};
  display: grid;
  gap: 1rem;
  margin: 2rem 0;
  max-width: 26rem;
  padding: 1.5rem;
`

const FormGroup = styled.div`
  label {
    display: grid;
    font-weight: 700;
  }
`

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useUserActions()

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      await login({ username, password })
      setUsername('')
      setPassword('')
      navigate('/')
    } catch {
      return
    }
  }

  return (
    <Form onSubmit={handleLogin}>
      <FormGroup>
        <label>
          username
          <Input type="text" value={username} onChange={({ target }) => setUsername(target.value)} />
        </label>
      </FormGroup>
      <FormGroup>
        <label>
          password
          <Input type="password" value={password} onChange={({ target }) => setPassword(target.value)} />
        </label>
      </FormGroup>
      <Button type="submit">login</Button>
    </Form>
  )
}

export default LoginForm
