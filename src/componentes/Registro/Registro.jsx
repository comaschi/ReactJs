import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const Registro = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await signup(email, password);
            navigate("/");

        } catch (error) {
            setError(
                "No se pudo crear la cuenta. Verificá los datos."
            );
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
            />

            {error && <p>{error}</p>}

            <button type="submit">
                Registrarse
            </button>

        </form>
    );
};
