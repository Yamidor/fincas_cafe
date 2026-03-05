import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Coffee, Search, CheckCircle2, DollarSign, Wallet } from 'lucide-react';
import api from '../../services/api';

const CosechaModule = ({ fincaId }) => {
    const [loading, setLoading] = useState(false);
    const [obreroData, setObreroData] = useState(null);
    const [precioKilo, setPrecioKilo] = useState(1000); // Default placeholder

    const [cosechaForm, setCosechaForm] = useState({
        cedulaObrero: '',
        kilos: '',
        fecha: new Date().toISOString().split('T')[0],
        hora: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    });

    const buscarObrero = async () => {
        if (cosechaForm.cedulaObrero.length < 5) return;
        try {
            const res = await api.get(`/labor/obrero-balance/${fincaId}/${cosechaForm.cedulaObrero}`);
            setObreroData(res.data);
        } catch (err) {
            setObreroData(null);
            toast.error('Obrero no encontrado');
        }
    };

    const handleCosechaSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/labor/cosecha', { ...cosechaForm, finca_id: fincaId });
            toast.success('Entrega de café registrada');
            setCosechaForm({ ...cosechaForm, kilos: '' });
            buscarObrero(); // Recargar balance del obrero
        } catch (err) {
            toast.error('Error al registrar entrega');
        } finally {
            setLoading(false);
        }
    };

    const liquidarPago = async () => {
        if (!obreroData || !window.confirm(`¿Seguro que desea generar el pago para ${obreroData.obrero.nombres}?`)) return;
        setLoading(true);
        try {
            await api.post('/labor/pago', {
                finca_id: fincaId,
                obrero_id: obreroData.obrero.id,
                precio_kilo_cosecha: precioKilo
            });
            toast.success('Pago generado y liquidado correctamente');
            setObreroData(null);
            setCosechaForm({ ...cosechaForm, cedulaObrero: '' });
        } catch (err) {
            toast.error('Error al liquidar pago');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-right duration-500">
            {/* Columna Registro */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-coffeeDark/5">
                    <div className="border-b border-gray-100 pb-4 mb-6">
                        <h3 className="text-xl font-serif font-bold text-coffeeDark">Registro de Entrega de Café</h3>
                        <p className="text-sm text-gray-400 font-sans">Registra hasta 3 entregas diarias por obrero.</p>
                    </div>

                    <form onSubmit={handleCosechaSubmit} className="space-y-6">
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1">
                                <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Obrero (Cédula)</label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                                    <input
                                        type="text"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                        placeholder="Buscar obrero..."
                                        value={cosechaForm.cedulaObrero}
                                        onChange={e => setCosechaForm({ ...cosechaForm, cedulaObrero: e.target.value })}
                                        onBlur={buscarObrero}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="md:w-1/3">
                                <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Precio x Kilo Aktivo</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                                    <input
                                        type="number"
                                        className="w-full pl-10 pr-4 py-3 bg-parchment/50 border border-coffeeDark/10 rounded-xl font-bold text-jungleGreen"
                                        value={precioKilo}
                                        onChange={e => setPrecioKilo(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Kilogramos</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                    placeholder="0.0"
                                    value={cosechaForm.kilos}
                                    onChange={e => setCosechaForm({ ...cosechaForm, kilos: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Fecha</label>
                                <input
                                    type="date"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none text-sm"
                                    value={cosechaForm.fecha}
                                    onChange={e => setCosechaForm({ ...cosechaForm, fecha: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Hora</label>
                                <input
                                    type="time"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none text-sm"
                                    value={cosechaForm.hora}
                                    onChange={e => setCosechaForm({ ...cosechaForm, hora: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !obreroData}
                            className="w-full btn-primary py-4 shadow-lg flex items-center justify-center gap-2"
                        >
                            <Coffee size={20} /> Guardar Entrega
                        </button>
                    </form>
                </div>
            </div>

            {/* Columna Balance Obrero */}
            <div className="space-y-6">
                <div className="bg-coffeeDark text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-lg font-serif font-bold flex items-center gap-2 mb-6">
                            <Wallet className="text-harvestGold" /> Balance del Trabajador
                        </h3>

                        {obreroData ? (
                            <div className="space-y-4">
                                <div className="border-b border-white/10 pb-4">
                                    <p className="text-xs uppercase opacity-60 tracking-widest font-bold">Obrero</p>
                                    <p className="text-xl font-bold">{obreroData.obrero.nombres}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-[10px] uppercase opacity-50 font-bold">Labores</p>
                                        <p className="text-lg font-serif">{obreroData.jornales.length}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase opacity-50 font-bold">Entregas Café</p>
                                        <p className="text-lg font-serif">{obreroData.cosechas.length}</p>
                                    </div>
                                </div>

                                <div className="bg-white/10 p-4 rounded-2xl mt-4">
                                    <p className="text-xs opacity-60 font-bold">Total Kilos Pendientes</p>
                                    <p className="text-2xl font-bold text-leafGreen">{obreroData.cosechas.reduce((acc, curr) => acc + parseFloat(curr.kilos), 0)} Kg</p>
                                </div>

                                <button
                                    onClick={liquidarPago}
                                    disabled={loading}
                                    className="w-full bg-harvestGold hover:bg-white hover:text-coffeeDark text-white py-3 rounded-xl font-bold transition-all mt-4"
                                >
                                    Generar y Liquidar Pago
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-10 opacity-30">
                                <Search size={48} className="mx-auto mb-4" />
                                <p className="text-sm">Busca un trabajador para ver sus pagos pendientes</p>
                            </div>
                        )}
                    </div>
                    <Coffee className="absolute -right-10 -top-10 text-white/5 w-60 h-60" />
                </div>
            </div>
        </div>
    );
};

export default CosechaModule;
