import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Login() {

    const [form, setForm] = useState({ username: '', password: '' })

    const navigate = useNavigate()
    const iniciarSesion = () => {
        if (form.username && form.password) {
            navigate('/home', { state: { form } })
        } else {
            alert('Por favor, rellene todos los campos')
        }
    }
    return (
        <div className="login-container">
            <h1>Bienvenido</h1>
            <form onSubmit={(e) => { e.preventDefault(); iniciarSesion() }}>
                <label htmlFor="username">Usuario</label>
                <input type="text" id="username" onChange={(e) => setForm(prev => ({ ...prev, username: e.target.value }))} />
                <label htmlFor="password">Contraseña</label>
                <input type="password" id="password" onChange={(e) => setForm(prev => ({ ...prev, password: e.target.value }))} />
                <button type='submit'>Iniciar Sesión</button>
            </form>
        </div>
    )
}
export default Login