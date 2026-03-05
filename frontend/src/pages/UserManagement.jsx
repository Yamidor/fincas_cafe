import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { User, Shield, UserX, UserCheck, Plus, Search } from 'lucide-react';
import api from '../services/api';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [filter, setFilter] = useState('');
    const [loading, setLoading] = useState(true);

    const loadUsers = async () => {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (err) {
            toast.error('Error al cargar usuarios');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadUsers(); }, []);

    const toggleStatus = async (id) => {
        try {
            await api.post(`/admin/toggle-user/${id}`);
            toast.success('Estado actualizado');
            loadUsers();
        } catch (err) {
            toast.error('Error al actualizar estado');
        }
    };

    const filteredUsers = users.filter(u =>
        u.nombres.toLowerCase().includes(filter.toLowerCase()) ||
        u.cedula.includes(filter)
    );

    return (
        <div className="space-y-6">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-serif font-bold">Gestión de Usuarios</h2>
                    <p className="text-gray-500">Administra los accesos y roles de la plataforma.</p>
                </div>
            </header>

            <div className="bg-white rounded-3xl shadow-sm border border-coffeeDark/5 p-4">
                <div className="relative mb-6">
                    <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Buscar por nombre o cédula..."
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-jungleGreen outline-none"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-400 uppercase text-[10px] font-bold tracking-widest border-b border-gray-100">
                                <th className="px-6 py-4">Usuario</th>
                                <th className="px-6 py-4">Cédula</th>
                                <th className="px-6 py-4">Rol</th>
                                <th className="px-6 py-4">Estado</th>
                                <th className="px-6 py-4 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredUsers.map(user => (
                                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${user.rol === 'Admin' ? 'bg-purple-100 text-purple-600' : 'bg-parchment text-coffeeDark'}`}>
                                                <User size={18} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-coffeeDark">{user.nombres}</p>
                                                <p className="text-xs text-gray-400">{user.correo}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-sm">{user.cedula}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${user.rol === 'Admin' ? 'bg-purple-100 text-purple-600' : user.rol === 'Caficultor' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                                            {user.rol}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {user.activo ? (
                                            <span className="flex items-center gap-1 text-green-600 font-bold"><UserCheck size={14} /> Activo</span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-red-500 font-bold"><UserX size={14} /> Inactivo</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => toggleStatus(user.id)}
                                            className={`p-2 rounded-xl transition-all ${user.activo ? 'bg-red-50 text-red-500 hover:bg-red-500 hover:text-white' : 'bg-green-50 text-green-600 hover:bg-green-600 hover:text-white'}`}
                                            title={user.activo ? 'Desactivar' : 'Activar'}
                                        >
                                            {user.activo ? <UserX size={18} /> : <UserCheck size={18} />}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
