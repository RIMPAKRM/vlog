import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useLoginMutation } from '../app/authApi'
import { setCredentials } from '../app/authSlice'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import type { User } from '../types/auth'

const demoUser: User = {
  id: 0,
  username: 'maksim',
  email: 'maksim.murov@example.com',
  firstName: 'Maksim',
  lastName: 'Murov',
  image: 'https://dummyjson.com/icon/maksim/128',
}

const isDemoAccount = (username: string, password: string) => {
  const name = username.trim().toLowerCase()
  return (
    ['maksim', 'maksim.murov', 'maksim murov', 'maksim_murov', 'murov'].includes(
      name,
    ) && password === 'maks123'
  )
}

function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const token = useAppSelector((state) => state.auth.token)
  const [login, { isLoading }] = useLoginMutation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (token) {
    return <Navigate to="/" replace />
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (isDemoAccount(username, password)) {
      dispatch(setCredentials({ token: 'demo-token', user: demoUser }))
      navigate('/', { replace: true })
      return
    }
    try {
      const user = await login({ username, password }).unwrap()
      dispatch(
        setCredentials({
          token: user.accessToken,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            image: user.image,
          },
        }),
      )
      navigate('/', { replace: true })
    } catch {
      setError('Неверный логин или пароль')
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="card shadow-sm">
        <div className="card-body p-6">
          <h1 className="mb-4 text-center text-2xl font-bold text-gray-900">
            Вход
          </h1>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label
                htmlFor="username"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Логин
              </label>
              <input
                id="username"
                type="text"
                className="form-control"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="password"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Пароль
              </label>
              <input
                id="password"
                type="password"
                className="form-control"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={isLoading}
            >
              {isLoading ? 'Вход...' : 'Войти'}
            </button>
          </form>
          <p className="mt-3 text-center text-sm text-gray-500">
            Демо: Maksim Murov / maks123
            <br />
            Тестовый (API): emilys / emilyspass
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
