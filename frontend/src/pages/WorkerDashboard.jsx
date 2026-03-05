import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Wallet, Coffee, ClipboardList, History, CheckCircle2, Clock } from 'lucide-react';
import api from '../services/api';

const WorkerDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await api.get('/labor/worker-portal');
                setData(res.data);
            } catch (err) {
                toast.error('Error al cargar datos del portal');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div className="p-12 text-center text-gray-400 font-serif italic text-xl">Preparando tu panel de trabajo...</div>;
    if (!data) return null;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <header>
                <h2 className="text-3xl font-serif font-bold text-coffeeDark">Mi Panel de Trabajo</h2>
                <p className="text-gray-500">Consulta tus pagos pendientes y tu historial.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Labores Pendientes */}
                <section className="bg-white rounded-3xl p-8 shadow-sm border border-coffeeDark/5">
                    <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                        <ClipboardList className="text-harvestGold" /> Labores Pendientes
                    </h3>
                    <div className="space-y-4">
                        {data.pendientes.jornales.length === 0 ? (
                            <p className="text-gray-400 text-sm italic">Sin labores pendientes de pago</p>
                        ) : data.pendientes.jornales.map(j => (
                            <div key={j.id} className="flex justify-between items-center p-4 bg-parchment/30 rounded-2xl border border-coffeeDark/5">
                                <div>
                                    <p className="font-bold text-coffeeDark uppercase text-sm">{j.actividad}</p>
                                    <p className="text-xs text-gray-400">{j.Finca?.nombre} • {j.fecha}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-serif font-bold text-jungleGreen">${parseFloat(j.valor).toLocaleString()}</p>
                                    <span className="text-[10px] bg-harvestGold/10 text-harvestGold px-2 py-0.5 rounded-full font-bold">PENDIENTE</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Cosecha Pendiente */}
                <section className="bg-white rounded-3xl p-8 shadow-sm border border-coffeeDark/5">
                    <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                        <Coffee className="text-leafGreen" /> Cosecha Pendiente
                    </h3>
                    <div className="space-y-4">
                        {data.pendientes.cosecha.length === 0 ? (
                            <p className="text-gray-400 text-sm italic">Sin entregas de café pendientes</p>
                        ) : data.pendientes.cosecha.map(c => (
                            <div key={c.id} className="flex justify-between items-center p-4 bg-parchment/30 rounded-2xl border border-coffeeDark/5">
                                <div>
                                    <p className="font-bold text-coffeeDark uppercase text-sm">{c.kilos} Kg Recolectados</p>
                                    <p className="text-xs text-gray-400">{c.Finca?.nombre} • {c.fecha} {c.hora}</p>
                                </div>
                                <div className="text-right">
                                    <Clock className="w-4 h-4 text-harvestGold inline mr-1" />
                                    <span className="text-[10px] bg-harvestGold/10 text-harvestGold px-2 py-0.5 rounded-full font-bold">POR LIQUIDAR</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Historial de Pagos */}
            <section className="bg-jungleGreen text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                        <History className="text-leafGreen" /> Historial de Pagos Recibidos
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {data.historialPagos.length === 0 ? (
                            <p className="text-white/40 text-sm italic col-span-full">Aún no has recibido pagos registrados en el sistema.</p>
                        ) : data.historialPagos.map(p => (
                            <div key={p.id} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/5 flex justify-between items-center">
                                <div>
                                    <p className="text-xs opacity-60 font-bold uppercase tracking-wider">{p.fecha}</p>
                                    <p className="text-xl font-bold font-serif text-leafGreen">${parseFloat(p.valor_total).toLocaleString()}</p>
                                </div>
                                <CheckCircle2 className="text-leafGreen" size={24} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WorkerDashboard;
