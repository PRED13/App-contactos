import { useEffect, useState } from 'react';

//para iconos de boostrap
import {
    BsWhatsapp,
    BsTrash,
    BsPencilSquare,
    BsBoxArrowRight,
    BsPersonLinesFill,
    BsPersonRolodex
} from 'react-icons/bs';

function Home() {

    const [contactos, setContactos] = useState([]);

    const [formData, setFormData] = useState({
        nombre: '',
        telefono: '',
        email: '',
        empresa: ''
    });
    const [modoEdicion, setModoEdicion] = useState(false);
    const [contactoEditando, setContactoEditando] = useState(null);

    const token = localStorage.getItem('token');

    const obtenerContactos = async () => {

        try {

            const response = await fetch(
                'http://localhost:3000/api/contactos',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            setContactos(data);

        } catch (error) {

            console.error(error);
        }
    };

    useEffect(() => {
        obtenerContactos();
    }, []);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const cargarEdicion = (contacto) => {

        setModoEdicion(true);

        setContactoEditando(contacto.id);

        setFormData({
            nombre: contacto.nombre,
            telefono: contacto.telefono,
            email: contacto.email,
            empresa: contacto.empresa
        });
    };

    const crearContacto = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                'http://localhost:3000/api/contactos',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            alert(data.mensaje);

            setFormData({
                nombre: '',
                telefono: '',
                email: '',
                empresa: ''
            });

            obtenerContactos();

        } catch (error) {

            console.error(error);
        }
    };

    const actualizarContacto = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                `http://localhost:3000/api/contactos/${contactoEditando}`,
                {
                    method: 'PUT',

                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            alert(data.mensaje);

            setModoEdicion(false);

            setContactoEditando(null);

            setFormData({
                nombre: '',
                telefono: '',
                email: '',
                empresa: ''
            });

            obtenerContactos();

        } catch (error) {

            console.error(error);
        }
    };

    const eliminarContacto = async (id) => {

        try {

            const response = await fetch(
                `http://localhost:3000/api/contactos/${id}`,
                {
                    method: 'DELETE',

                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            alert(data.mensaje);

            obtenerContactos();

        } catch (error) {

            console.error(error);
        }
    };

    const abrirWhatsApp = (telefono, nombre) => {

        const mensaje = `Hola ${nombre} te envio este mensaje desde App Contactos`;

        const url = `https://wa.me/52${telefono}?text=${encodeURIComponent(mensaje)}`;

        window.open(url, '_blank');
    };

    const logout = () => {

        localStorage.removeItem('token');

        localStorage.removeItem('usuario');

        window.location.href = '/';
    };

    return (

        <div className="min-h-screen bg-[#11111b] text-[#cdd6f4] p-8 font-mono selection:bg-[#585b70]">
            <div className="max-w-6xl mx-auto">

                {/* Header Superior / Barra del Sistema Estilo Waybar */}
                <div className="flex justify-between items-center border-b border-[#313244] pb-4 mb-8">
                    <h1 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3 text-[#cba6f7]">
                        Mis Contactos <BsPersonRolodex size={28}/>
                    </h1>

                    <button
                        onClick={logout}
                        className="bg-[#f38ba8] hover:bg-[#eba0b0] text-[#11111b] font-bold px-4 py-1.5 text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
                    >
                        Log-out <BsBoxArrowRight size={16}/>
                    </button>
                </div>
                <form
                    onSubmit={modoEdicion ? actualizarContacto : crearContacto}
                    className="bg-[#181825] border border-[#313244] p-6 mb-10 shadow-2xl"
                >
                    <div className="text-[#cba6f7] text-xs mb-4 uppercase tracking-widest border-b border-[#313244] pb-2">
                        ~ / {modoEdicion ? 'actualizar_contacto.sh' : 'crear_contacto.sh'}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <input
                            type="text"
                            name="nombre"
                            placeholder="Nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            className="bg-[#11111b] border border-[#45475a] text-[#cdd6f4] placeholder-[#6c7086] p-3 text-sm outline-none focus:border-[#cba6f7] transition-colors"
                        />

                        <input
                            type="text"
                            name="telefono"
                            placeholder="Teléfono"
                            value={formData.telefono}
                            onChange={handleChange}
                            className="bg-[#11111b] border border-[#45475a] text-[#cdd6f4] placeholder-[#6c7086] p-3 text-sm outline-none focus:border-[#a6e3a1] transition-colors"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="bg-[#11111b] border border-[#45475a] text-[#cdd6f4] placeholder-[#6c7086] p-3 text-sm outline-none focus:border-[#89b4fa] transition-colors"
                        />

                        <input
                            type="text"
                            name="empresa"
                            placeholder="Empresa"
                            value={formData.empresa}
                            onChange={handleChange}
                            className="bg-[#11111b] border border-[#45475a] text-[#cdd6f4] placeholder-[#6c7086] p-3 text-sm outline-none focus:border-[#fab387] transition-colors"
                        />
                    </div>

                    <button
                        className="mt-5 bg-[#cba6f7] hover:bg-[#b4befe] text-[#11111b] text-xs font-bold py-2.5 px-5 uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_10px_rgba(203,166,247,0.2)]"
                    >
                        {modoEdicion ? 'Actualizar Contacto' : 'Agregar Contacto'}
                        <BsPersonLinesFill size={16}/>
                    </button>
                </form>

                {/* Subtítulo de sección */}
                <div className="text-xs text-[#6c7086] mb-4 uppercase tracking-widest">
                    [ lista_contactos / activos ]
                </div>

                {/* Grid de tarjetas de contactos */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        contactos.map((contacto) => (
                            /* Contenedor del borde de ventana activa (Gradiente Hyprland) */
                            <div
                                key={contacto.id}
                                className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#94e2d5] p-[1px] shadow-[0_0_15px_rgba(137,180,250,0.15)]"
                            >
                                {/* Interior de la ventana simulada */}
                                <div className="bg-[#1e1e2e] p-5 text-[#cdd6f4] h-full flex flex-col justify-between">
                                    
                                    <div>
                                        {/* Título de la ventana */}
                                        <div className="flex justify-between items-center border-b border-[#313244] pb-2 mb-4 text-xs text-[#a6adc8]">
                                            <span className="font-bold text-[#89b4fa]">id: {contacto.id}</span>
                                            <span className="text-[#6c7086]">active</span>
                                        </div>

                                        <h2 className="text-xl font-extrabold mb-3 text-[#f5e0dc] tracking-tight truncate">
                                            {contacto.nombre}
                                        </h2>

                                        <div className="space-y-1.5 text-sm mb-6">
                                            <p className="text-[#a6e3a1] truncate">
                                                <span className="text-[#6c7086] mr-1">$</span> tel: {contacto.telefono}
                                            </p>
                                            <p className="text-[#cdd6f4] truncate">
                                                <span className="text-[#6c7086] mr-1">$</span> mail: {contacto.email}
                                            </p>
                                            <p className="text-[#fab387] truncate">
                                                <span className="text-[#6c7086] mr-1">$</span> corp: {contacto.empresa}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Botonera inferior estilo barra de comandos de terminal */}
                                    <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-[#313244]">
                                        <button
                                            onClick={() => abrirWhatsApp(contacto.telefono, contacto.nombre)}
                                            className="border border-[#a6e3a1] text-[#a6e3a1] hover:bg-[#a6e3a1] hover:text-[#11111b] py-1.5 px-2 flex items-center justify-center gap-1 transition-all"
                                        >
                                            WhatsApp <BsWhatsapp size={14} />
                                        </button>

                                        <button
                                            onClick={() => cargarEdicion(contacto)}
                                            className="border border-[#f9e2af] text-[#f9e2af] hover:bg-[#f9e2af] hover:text-[#11111b] py-1.5 px-2 flex items-center justify-center gap-1 transition-all"
                                        >
                                            Editar <BsPencilSquare size={14}/>
                                        </button>

                                        <button
                                            onClick={() => eliminarContacto(contacto.id)}
                                            className="border border-[#f38ba8] text-[#f38ba8] hover:bg-[#f38ba8] hover:text-[#11111b] py-1.5 px-2 flex items-center justify-center gap-1 transition-all"
                                        >
                                            Eliminar <BsTrash size={14}/>
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))
                    }
                </div>

            </div>
        </div>
    );
}

export default Home;