import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import api from '../../services/api';

const BalanceModule = ({ fincaId }) => {
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBalance = async () => {
            try {
                const res = await api.get(`/labor/balance/${fincaId}`);
                setBalance(res.data);
            } catch (err) {
                toast.error('Error al cargar balance financiero');
            } finally {
                setLoading(false);
            }
        };
        loadBalance();
    }, [fincaId]);

    if (loading) return <div className="p-12 text-center text-gray-400">Calculando balance financiero...</div>;
    if (!balance) return null;

    const pieData = [
        { name: 'Insumos', value: balance.insumos },
        { name: 'Mano de Obra', value: balance.manoDeObra },
    ];

    const barData = [
        { name: 'Ingresos', valor: balance.ingresos },
        { name: 'Gastos', valor: balance.totalGastos },
    ];

    const COLORS = ['#C8860A', '#1B4332'];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-coffeeDark/5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Ingresos Totales</p>
                    <div className="flex items-center gap-2 mt-2">
                        <TrendingUp className="text-green-500" size={20} />
                        <p className="text-2xl font-serif font-bold text-jungleGreen">${balance.ingresos.toLocaleString()}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-coffeeDark/5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gastos Totales</p>
                    <div className="flex items-center gap-2 mt-2">
                        <TrendingDown className="text-red-500" size={20} />
                        <p className="text-2xl font-serif font-bold text-red-600">${balance.totalGastos.toLocaleString()}</p>
                    </div>
                </div>
                <div className="md:col-span-2 bg-jungleGreen p-6 rounded-3xl shadow-xl text-white flex justify-between items-center">
                    <div>
                        <p className="text-xs font-bold opacity-70 uppercase tracking-widest">Utilidad Neta</p>
                        <p className="text-3xl font-serif font-bold mt-1">${balance.utilidad.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-white/10 rounded-2xl">
                        <Wallet size={32} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-coffeeDark/5">
                    <h3 className="text-lg font-serif font-bold mb-6">Distribución de Gastos</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-coffeeDark/5">
                    <h3 className="text-lg font-serif font-bold mb-6">Comparativa Ingresos vs Gastos</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={barData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Bar dataKey="valor" radius={[10, 10, 0, 0]}>
                                    <Cell fill="#52B788" />
                                    <Cell fill="#3B1A08" />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-coffeeDark/5">
                <h3 className="text-lg font-serif font-bold mb-6">Ventas por Tipo de Café</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {Object.entries(balance.ventasPorTipo).map(([tipo, valor]) => (
                        <div key={tipo} className="border border-parchment rounded-2xl p-4 flex justify-between items-center group hover:bg-parchment transition-colors">
                            <span className="font-bold text-coffeeDark uppercase text-sm">{tipo}</span>
                            <span className="text-lg font-serif font-bold text-jungleGreen">${valor.toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BalanceModule;
