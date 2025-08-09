import { Link } from 'react-router-dom'

export function CreateRoom() {
  return (
    <div>
      <h1>Create Room Page</h1>

      <Link className="underline" to={'/room'}>
        Acessar Sala
      </Link>
    </div>
  )
}
