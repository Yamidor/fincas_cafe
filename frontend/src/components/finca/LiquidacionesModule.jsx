import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Users, DollarSign, Wallet, CheckCircle2, ChevronRight, AlertCircle, Search } from 'lucide-react';
import api from '../../services/api';

const LiquidacionesModule = ({ fincaId }) => {
    const [liquidaciones, setLiquidaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [precioKilo, setPrecioKilo] = useState(1000);
    const [processing, setProcessing] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const loadLiquidaciones = async () => {
        try {
            const res = await api.get(`/labor/liquidaciones-pendientes/${fincaId}`);
            setLiquidaciones(res.data);
        } catch (err) {
            toast.error('Error al cargar liquidaciones pendientes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLiquidaciones();
    }, [fincaId]);

    const handleLiquidar = async (obreroId, obreroNombre) => {
        if (!window.confirm(`¿Seguro que desea liquidar todos los pagos para ${obreroNombre}?`)) return;

        setProcessing(true);
        try {
            await api.post('/labor/pago', {
                finca_id: fincaId,
                obrero_id: obreroId,
                precio_kilo_cosecha: precioKilo
            });
            toast.success(`Liquidación exitosa para ${obreroNombre}`);
            loadLiquidaciones();
        } catch (err) {
            toast.error('Error al procesar la liquidación');
        } finally {
            setProcessing(false);
        }
    };

    if (loading) return <div className="p-12 text-center text-gray-400">Buscando labores pendientes...</div>;

    const filteredLiquidaciones = liquidaciones.filter(liq =>
        liq.obrero.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
        liq.obrero.cedula.includes(searchTerm)
    );

    const totalGeneralPagar = filteredLiquidaciones.reduce((acc, curr) => {
        return acc + curr.totalJornales + (curr.totalKilos * precioKilo);
    }, 0);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header / Global Settings */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-coffeeDark/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-parchment rounded-2xl">
                        <Users className="text-jungleGreen w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-coffeeDark">Liquidaciones de Planilla</h3>
                        <p className="text-sm text-gray-400">Total trabajadores pendientes: {liquidaciones.length}</p>
                    </div>
                </div>

                <div className="flex-1 max-w-md w-full relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Buscar obrero por nombre o cédula..."
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-jungleGreen outline-none shadow-inner"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex-1 md:flex-none">
                        <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Precio x Kilo Recolectado</label>
                        <div className="flex items-center gap-2">
                            <DollarSign className="text-jungleGreen w-4 h-4" />
                            <input
                                type="number"
                                className="bg-transparent font-bold text-jungleGreen outline-none w-24"
                                value={precioKilo}
                                onChange={(e) => setPrecioKilo(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="bg-jungleGreen text-white p-4 rounded-2xl shadow-lg flex-1 md:flex-none">
                        <p className="text-[10px] uppercase font-bold opacity-70">Total a Liquidar</p>
                        <p className="text-xl font-bold">${totalGeneralPagar.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* Workers List */}
            {liquidaciones.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-100">
                    <CheckCircle2 className="mx-auto text-leafGreen w-12 h-12 mb-4 opacity-50" />
                    <h4 className="text-xl font-serif font-bold text-coffeeDark">Todo al día</h4>
                    <p className="text-gray-400">No hay labores ni cosechas pendientes de pago en esta hacienda.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredLiquidaciones.map(liq => (
                        <div key={liq.obrero.id} className="bg-white rounded-3xl p-6 shadow-sm border border-coffeeDark/5 hover:border-jungleGreen/30 transition-all group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-parchment rounded-xl flex items-center justify-center font-bold text-coffeeDark border border-coffeeDark/10">
                                        {liq.obrero.nombres.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-coffeeDark">{liq.obrero.nombres}</h4>
                                        <p className="text-xs text-gray-400">C.C. {liq.obrero.cedula}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-400 uppercase font-bold">Por pagar</p>
                                    <p className="text-xl font-serif font-bold text-jungleGreen">
                                        ${(liq.totalJornales + (liq.totalKilos * precioKilo)).toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gray-50 p-3 rounded-xl">
                                    <p className="text-[10px] uppercase font-bold text-gray-400">Labores</p>
                                    <p className="font-bold text-coffeeDark">{liq.jornales.length} jornales</p>
                                    <p className="text-xs text-gray-400">${liq.totalJornales.toLocaleString()}</p>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-xl">
                                    <p className="text-[10px] uppercase font-bold text-gray-400">Cosecha</p>
                                    <p className="font-bold text-coffeeDark">{liq.totalKilos} Kilos</p>
                                    <p className="text-xs text-gray-400">${(liq.totalKilos * precioKilo).toLocaleString()}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => handleLiquidar(liq.obrero.id, liq.obrero.nombres)}
                                disabled={processing}
                                className="w-full bg-parchment text-coffeeDark py-3 rounded-xl font-bold flex items-center justify-center gap-2 group-hover:bg-jungleGreen group-hover:text-white transition-all shadow-sm"
                            >
                                <Wallet size={18} /> {processing ? 'Procesando...' : 'Liquidar Pago'}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LiquidacionesModule;
