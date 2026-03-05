import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, ShoppingCart, UserCheck, Coffee, BarChart3, Info, Wallet } from 'lucide-react';
import api from '../services/api';
import GastosModule from '../components/finca/GastosModule';
import CosechaModule from '../components/finca/CosechaModule';
import VentasModule from '../components/finca/VentasModule';
import BalanceModule from '../components/finca/BalanceModule';
import LiquidacionesModule from '../components/finca/LiquidacionesModule';

const FincaDetails = () => {
    const { id } = useParams();
    const [finca, setFinca] = useState(null);
    const [activeTab, setActiveTab] = useState('gastos');

    useEffect(() => {
        const loadFinca = async () => {
            try {
                const res = await api.get(`/fincas/${id}`);
                setFinca(res.data);
            } catch (err) {
                toast.error('Error al cargar detalles de la finca');
            }
        };
        loadFinca();
    }, [id]);

    if (!finca) return <div className="p-8 text-center">Cargando hacienda...</div>;

    const tabs = [
        { id: 'gastos', label: 'Gastos y Labores', icon: ShoppingCart },
        { id: 'cosecha', label: 'Cosecha', icon: Coffee },
        { id: 'ventas', label: 'Ventas', icon: BarChart3 },
        { id: 'liquidar', label: 'Liquidar', icon: Wallet },
        { id: 'balance', label: 'Balance', icon: BarChart3 },
    ];

    return (
        <div className="space-y-6">
            <Link to="/farmer" className="inline-flex items-center gap-2 text-jungleGreen font-bold hover:underline mb-4">
                <ArrowLeft size={16} /> Volver a mis haciendas
            </Link>

            <header className="bg-white rounded-3xl p-8 shadow-sm border border-coffeeDark/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-coffeeDark">{finca.nombre}</h1>
                    <div className="flex gap-4 mt-2">
                        <span className="bg-parchment text-coffeeDark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{finca.hectareas} Ha</span>
                        <span className="bg-leafGreen/10 text-jungleGreen px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{finca.num_arboles} Árboles</span>
                    </div>
                </div>

                <div className="flex bg-gray-50 p-1 rounded-2xl border border-gray-100 overflow-x-auto max-w-full">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-jungleGreen text-white shadow-lg' : 'text-gray-400 hover:text-coffeeDark'}`}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </header>

            <div className="mt-8">
                {activeTab === 'gastos' && <GastosModule fincaId={id} />}
                {activeTab === 'cosecha' && <CosechaModule fincaId={id} />}
                {activeTab === 'ventas' && <VentasModule fincaId={id} />}
                {activeTab === 'liquidar' && <LiquidacionesModule fincaId={id} />}
                {activeTab === 'balance' && <BalanceModule fincaId={id} />}
            </div>
        </div>
    );
};

export default FincaDetails;
