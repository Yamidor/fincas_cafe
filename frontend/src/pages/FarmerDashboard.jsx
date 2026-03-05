import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Plus, Coffee, Trees as Tree, Ruler, ArrowRight, DollarSign, ShoppingCart, UserCheck, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';
import api from '../services/api';
import FincaFormModal from '../components/FincaFormModal';
import FincaDetails from './FincaDetails';

const FincaCard = ({ finca }) => {
    return (
        <div className="hacienda-card group relative">
            <div className="bg-jungleGreen/10 h-32 flex items-center justify-center relative overflow-hidden">
                <Coffee className="w-16 h-16 text-jungleGreen/20 absolute -right-4 -bottom-4 rotate-12" />
                <Tree className="w-12 h-12 text-jungleGreen animate-pulse" />
            </div>

            <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-coffeeDark group-hover:text-jungleGreen transition-colors">{finca.nombre}</h3>

                <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-gray-500">
                        <Ruler size={16} className="text-harvestGold" />
                        <span className="text-sm font-medium">{finca.hectareas} Ha</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                        <Tree size={16} className="text-leafGreen" />
                        <span className="text-sm font-medium">{finca.num_arboles} Árboles</span>
                    </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                    {[
                        { icon: ShoppingCart, label: 'Gastos', color: 'text-red-500 bg-red-50' },
                        { icon: UserCheck, label: 'Obreros', color: 'text-blue-500 bg-blue-50' },
                        { icon: BarChart3, label: 'Balance', color: 'text-green-500 bg-green-50' }
                    ].map((item, idx) => (
                        <div key={idx} className={`p-2 rounded-lg ${item.color}`} title={item.label}>
                            <item.icon size={16} />
                        </div>
                    ))}
                </div>

                <Link
                    to={`/farmer/finca/${finca.id}`}
                    className="mt-6 w-full flex items-center justify-center gap-2 bg-coffeeDark text-white py-2 rounded-xl text-sm font-bold hover:bg-jungleGreen transition-colors"
                >
                    Gestionar Finca <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    );
};

const FarmerOverview = () => {
    const [fincas, setFincas] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const loadFincas = async () => {
        try {
            const res = await api.get('/fincas');
            setFincas(res.data);
        } catch (err) {
            toast.error('Error al cargar fincas');
        }
    };

    useEffect(() => { loadFincas(); }, []);

    return (
        <div className="space-y-8">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-4xl font-serif font-bold text-coffeeDark">Mis Haciendas</h2>
                    <p className="text-gray-500">Administra la producción y finanzas de tus tierras.</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> Nueva Finca
                </button>
            </header>

            {fincas.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-200">
                    <div className="w-20 h-20 bg-parchment rounded-full flex items-center justify-center mx-auto mb-4 text-harvestGold">
                        <Tree size={40} />
                    </div>
                    <h3 className="text-xl font-serif font-bold">No tienes fincas registradas</h3>
                    <p className="text-gray-400 mt-2">Comienza registrando tu primera propiedad cafetera.</p>
                    <button
                        onClick={() => setShowModal(true)}
                        className="mt-6 text-jungleGreen font-bold flex items-center gap-2 mx-auto hover:underline"
                    >
                        Registrar finca ahora <ArrowRight size={18} />
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {fincas.map(f => <FincaCard key={f.id} finca={f} />)}
                </div>
            )}

            <FincaFormModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onSuccess={loadFincas}
            />
        </div>
    );
};

const FarmerDashboard = () => {
    return (
        <Routes>
            <Route path="/" element={<FarmerOverview />} />
            <Route path="/finca/:id/*" element={<FincaDetails />} />
            <Route path="/balance" element={<div className="p-8"><h1>Balance Global (Próximamente)</h1></div>} />
        </Routes>
    );
};

export default FarmerDashboard;
