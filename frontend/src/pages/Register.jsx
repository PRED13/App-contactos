import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                'http://localhost:3000/api/auth/register',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            alert(data.mensaje);

            if (response.ok) {
                navigate('/');
            }

        } catch (error) {

            console.error(error);

            alert('Error registrando usuario');
        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-[#11111b] font-mono p-4 selection:bg-[#585b70]">
            
            {/* Contenedor del borde con gradiente estilo ventana activa de Hyprland */}
            <div className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#94e2d5] p-[1px] w-full max-w-sm shadow-[0_0_20px_rgba(137,180,250,0.15)]">
                
                {/* Cuerpo interno del formulario */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-[#1e1e2e] p-8 text-[#cdd6f4]"
                >
                    {/* Cabecera simulando una barra de título superior */}
                    <div className="flex justify-between items-center border-b border-[#313244] pb-2 mb-6 text-xs text-[#a6adc8]">
                        <span className="font-bold text-[#94e2d5]">~ / registro.sh</span>
                    </div>

                    <h1 className="text-2xl font-black mb-6 text-center uppercase tracking-wider text-[#f5e0dc]">
                        Registro
                    </h1>

                    <input
                        type="text"
                        name="nombre"
                        placeholder="Nombre"
                        className="w-full bg-[#11111b] border border-[#45475a] text-[#cdd6f4] placeholder-[#6c7086] p-3 mb-4 text-sm outline-none focus:border-[#fab387] transition-colors"
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="w-full bg-[#11111b] border border-[#45475a] text-[#cdd6f4] placeholder-[#6c7086] p-3 mb-4 text-sm outline-none focus:border-[#89b4fa] transition-colors"
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="w-full bg-[#11111b] border border-[#45475a] text-[#cdd6f4] placeholder-[#6c7086] p-3 mb-6 text-sm outline-none focus:border-[#cba6f7] transition-colors"
                        onChange={handleChange}
                    />

                    <button
                        className="w-full bg-[#94e2d5] hover:bg-[#a6e3a1] text-[#11111b] p-3 text-xs font-bold uppercase tracking-widest transition-all shadow-[0_0_10px_rgba(150,226,213,0.2)]"
                    >
                        Registrarse
                    </button>

                    <p className="mt-6 text-center text-xs text-[#a6adc8] tracking-wide">
                        ¿Ya tienes cuenta?
                        <Link
                            to="/"
                            className="text-[#89b4fa] hover:text-[#74c7ec] ml-2 underline decoration-[#313244] hover:decoration-[#89b4fa] transition-colors"
                        >
                            INICIAR SESIÓN
                        </Link>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Register;