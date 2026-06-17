import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Registro() {

    const navigate = useNavigate();

    const [usuario, setUsuario] = useState({
        nombre: "",
        correo: "",
        password: "",
        confirmar: ""
    });

    const [nivelPassword, setNivelPassword] = useState("");

    const handleChange = (e) => {

        const { name, value } = e.target;

        setUsuario({
            ...usuario,
            [name]: value
        });

        if(name === "password"){
            evaluarPassword(value);
        }
    };

    const evaluarPassword = (password) => {

        if(password.length < 6){
            setNivelPassword("Débil");
        }
        else if(
            password.length >= 6 &&
            /[A-Z]/.test(password) &&
            /[0-9]/.test(password)
        ){
            setNivelPassword("Fuerte");
        }
        else if(
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9]/.test(password) &&
            /[^A-Za-z0-9]/.test(password)
        ){
            setNivelPassword("Muy Fuerte");
        }
        else{
            setNivelPassword("Intermedia");
        }
    };

    const registrar = async () => {

        if(
            !usuario.nombre ||
            !usuario.correo ||
            !usuario.password ||
            !usuario.confirmar
        ){
            alert("Complete todos los campos");
            return;
        }

        if(!usuario.correo.includes("@")){
            alert("Correo inválido. Debe contener @");
            return;
        }

        if(usuario.password !== usuario.confirmar){
            alert("Las contraseñas no coinciden");
            return;
        }

        try{

            await api.post(
                "/auth/registro",
                {
                    nombre: usuario.nombre,
                    correo: usuario.correo,
                    password: usuario.password,
                    nivel_password: nivelPassword
                }
            );

            alert("Usuario registrado correctamente");

            navigate("/");

        }catch(error){

            alert("Error al registrar usuario");

            console.log(error);

        }
    };

    return (

        <div className="login-container">

            <div className="login-box">

                <h2>Registro de Usuario</h2>

                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre Completo"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="email"
                    name="correo"
                    placeholder="Correo Electrónico"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Contraseña"
                    onChange={handleChange}
                />

                <small>

                    Nivel de contraseña:

                    <b> {nivelPassword}</b>

                </small>

                <br /><br />

                <input
                    type="password"
                    name="confirmar"
                    placeholder="Confirmar Contraseña"
                    onChange={handleChange}
                />

                <br /><br />

                <button
                    className="btn-polmil"
                    onClick={registrar}
                >
                    Registrarse
                </button>

            </div>

        </div>
    );
}

export default Registro;