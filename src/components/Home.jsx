import { useLocation } from 'react-router-dom'

function Home() {
    const location = useLocation()
    const { username, password } = location.state?.form || {}

    return (
        <div className="home-container">
            <h1>Bienvenid@ {username}</h1>  
        </div>
    )
}
export default Home