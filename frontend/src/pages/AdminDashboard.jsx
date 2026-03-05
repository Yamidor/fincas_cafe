import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Users, UserPlus, ClipboardList, TrendingUp, Check, X, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import api from '../services/api';
import UserManagement from './UserManagement';

const AdminOverview = () => {
    const [stats, setStats] = useState({ users: 0, pending: 0, activeFincas: 0 });

    useEffect(() => {
        // Simular o cargar stats
        const loadStats = async () => {
            try {
                const users = await api.get('/admin/users');
                const pending = await api.get('/registro/pendientes');
                setStats({
                    users: users.data.length,
                    pending: pending.data.length,
                    activeFincas: 5 // Mock
                });
            } catch (err) {
                console.error(err);
            }
        };
        loadStats();
    }, []);

    const cards = [
        { label: 'Usuarios Totales', value: stats.users, icon: Users, color: 'bg-blue-500' },
        { label: 'Solicitudes Pendientes', value: stats.pending, icon: ClipboardList, color: 'bg-harvestGold' },
        { label: 'Fincas Registradas', value: stats.activeFincas, icon: TrendingUp, color: 'bg-jungleGreen' },
    ];

    return (
        <div className="space-y-8">
            <header>
                <h2 className="text-3xl font-serif font-bold text-coffeeDark">Resumen del Sistema</h2>
                <p className="text-gray-500">Bienvenido al panel central de administración.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-coffeeDark/5 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">{card.label}</p>
                            <p className="text-4xl font-serif font-bold mt-1">{card.value}</p>
                        </div>
                        <div className={`p-4 rounded-2xl ${card.color} text-white`}>
                            <card.icon size={28} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-jungleGreen rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
                <div className="relative z-10">
                    <h3 className="text-2xl font-serif font-bold mb-2">Control de Seguridad</h3>
                    <p className="opacity-80 max-w-md">Como administrador puedes gestionar permisos, aprobar nuevos miembros y mantener la integridad de los datos de las fincas.</p>
                    <Link to="/admin/solicitudes" className="mt-6 inline-flex items-center gap-2 bg-white text-jungleGreen px-6 py-2 rounded-xl font-bold hover:bg-leafGreen hover:text-white transition-all">
                        Ver solicitudes pendientes <ArrowRight size={18} />
                    </Link>
                </div>
                <ShieldCheck className="absolute right-[-20px] bottom-[-20px] text-white/10 w-48 h-48" />
            </div>
        </div>
    );
};

import { ArrowRight } from 'lucide-react'; // Needed for AdminOverview link

const SolicitudesView = () => {
    const [solicitudes, setSolicitudes] = useState([]);

    const loadSolicitudes = async () => {
        try {
            const res = await api.get('/registro/pendientes');
            setSolicitudes(res.data);
        } catch (err) {
            toast.error('Error al cargar solicitudes');
        }
    };

    useEffect(() => { loadSolicitudes(); }, []);

    const handleResponse = async (id, estado) => {
        try {
            await api.post(`/registro/responder/${id}`, { estado });
            toast.success(`Solicitud ${estado === 'Aprobada' ? 'Aprobada' : 'Rechazada'}`);
            loadSolicitudes();
        } catch (err) {
            toast.error('Error al procesar solicitud');
        }
    };

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-serif font-bold">Solicitudes de Registro</h2>
                    <p className="text-gray-500">Revisa y autoriza el ingreso de nuevos usuarios.</p>
                </div>
            </header>

            <div className="bg-white rounded-3xl shadow-sm border border-coffeeDark/5 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-400 uppercase text-[10px] font-bold tracking-widest border-b border-gray-100">
                            <th className="px-6 py-4">Usuario</th>
                            <th className="px-6 py-4">Cédula</th>
                            <th className="px-6 py-4">Rol Solicitado</th>
                            <th className="px-6 py-4">Teléfono</th>
                            <th className="px-6 py-4 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {solicitudes.length === 0 ? (
                            <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-400 font-medium">No hay solicitudes pendientes</td></tr>
                        ) : solicitudes.map((sol) => (
                            <tr key={sol.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <p className="font-bold text-coffeeDark">{sol.nombres}</p>
                                    <p className="text-xs text-gray-400">{sol.correo || 'Sin correo'}</p>
                                </td>
                                <td className="px-6 py-4 font-mono text-sm">{sol.cedula}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${sol.rol_solicitado === 'Caficultor' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                                        {sol.rol_solicitado}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm">{sol.telefono}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => handleResponse(sol.id, 'Aprobada')}
                                        className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all shadow-sm"
                                        title="Aprobar"
                                    >
                                        <Check size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleResponse(sol.id, 'Rechazada')}
                                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                        title="Rechazar"
                                    >
                                        <X size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const AdminDashboard = () => {
    return (
        <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/solicitudes" element={<SolicitudesView />} />
            <Route path="/users" element={<UserManagement />} />
        </Routes>
    );
};

export default AdminDashboard;
