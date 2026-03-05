import { useState } from 'react';
import { toast } from 'sonner';
import { DollarSign, Tag, User, Calendar, Weight } from 'lucide-react';
import api from '../../services/api';

const VentasModule = ({ fincaId }) => {
    const [loading, setLoading] = useState(false);
    const [ventaForm, setVentaForm] = useState({
        tipo_cafe: 'Excelso',
        kilos: '',
        precio_kilo: '',
        comprador: '',
        fecha: new Date().toISOString().split('T')[0]
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/labor/venta', { ...ventaForm, finca_id: fincaId });
            toast.success('Venta registrada con éxito');
            setVentaForm({
                tipo_cafe: 'Excelso',
                kilos: '',
                precio_kilo: '',
                comprador: '',
                fecha: new Date().toISOString().split('T')[0]
            });
        } catch (err) {
            toast.error('Error al registrar venta');
        } finally {
            setLoading(false);
        }
    };

    const totalVenta = ventaForm.kilos && ventaForm.precio_kilo
        ? (parseFloat(ventaForm.kilos) * parseFloat(ventaForm.precio_kilo)).toLocaleString()
        : '0';

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-coffeeDark/5 animate-in fade-in duration-500">
            <div className="border-b border-gray-100 pb-4 mb-8">
                <h3 className="text-2xl font-serif font-bold text-coffeeDark">Registro de Venta de Café</h3>
                <p className="text-sm text-gray-400">Registra tus ingresos por la comercialización del grano.</p>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                    <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">Tipo de Café</label>
                    <div className="relative">
                        <Tag className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                        <select
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none appearance-none"
                            value={ventaForm.tipo_cafe}
                            onChange={e => setVentaForm({ ...ventaForm, tipo_cafe: e.target.value })}
                        >
                            <option value="Pasilla">Pasilla (Baja calidad)</option>
                            <option value="Repila">Repila (Regular)</option>
                            <option value="Excelso">Café Bueno / Excelso</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">Kilos Vendidos</label>
                    <div className="relative">
                        <Weight className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                        <input
                            type="number"
                            step="0.1"
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                            placeholder="0.0"
                            value={ventaForm.kilos}
                            onChange={e => setVentaForm({ ...ventaForm, kilos: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">Precio por Kilo</label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                        <input
                            type="number"
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none text-jungleGreen font-bold"
                            placeholder="0.00"
                            value={ventaForm.precio_kilo}
                            onChange={e => setVentaForm({ ...ventaForm, precio_kilo: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">Comprador / Beneficiario</label>
                    <div className="relative">
                        <User className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                            placeholder="Ej: Cooperativa Andes"
                            value={ventaForm.comprador}
                            onChange={e => setVentaForm({ ...ventaForm, comprador: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">Fecha de Venta</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                        <input
                            type="date"
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                            value={ventaForm.fecha}
                            onChange={e => setVentaForm({ ...ventaForm, fecha: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div className="bg-parchment rounded-2xl p-4 flex flex-col justify-center border border-coffeeDark/5">
                    <p className="text-[10px] uppercase font-bold text-gray-500">Valor Total Estimado</p>
                    <p className="text-2xl font-serif font-bold text-jungleGreen">${totalVenta}</p>
                </div>

                <div className="lg:col-span-3 pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 text-lg shadow-xl flex items-center justify-center gap-3"
                    >
                        <DollarSign size={24} /> {loading ? 'Procesando...' : 'Registrar Venta de Café'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default VentasModule;
