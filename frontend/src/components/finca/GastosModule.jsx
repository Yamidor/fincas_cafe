import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { ShoppingBag, Users, Plus, Search, CheckCircle2, DollarSign, ShoppingCart } from 'lucide-react';
import api from '../../services/api';

const GastosModule = ({ fincaId }) => {
    const [view, setView] = useState('insumos'); // 'insumos' or 'jornales'
    const [loading, setLoading] = useState(false);
    const [obreroData, setObreroData] = useState({ cedula: '', nombres: '' });

    // Formulario Insumos
    const [insumoForm, setInsumoForm] = useState({
        descripcion: '',
        categoria: 'Abono',
        cantidad: '',
        valor_unitario: '',
        valor_total: '',
        fecha: new Date().toISOString().split('T')[0]
    });

    // Formulario Jornales
    const [jornalForm, setJornalForm] = useState({
        cedulaObrero: '',
        actividad: '',
        valor: '',
        fecha: new Date().toISOString().split('T')[0]
    });

    const handleInsumoSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const valor_total = parseFloat(insumoForm.cantidad) * parseFloat(insumoForm.valor_unitario);
            await api.post('/labor/insumo', { ...insumoForm, valor_total, finca_id: fincaId });
            toast.success('Insumo registrado');
            setInsumoForm({ descripcion: '', categoria: 'Abono', cantidad: '', valor_unitario: '', valor_total: '', fecha: new Date().toISOString().split('T')[0] });
        } catch (err) {
            toast.error('Error al registrar insumo');
        } finally {
            setLoading(false);
        }
    };

    const buscarObrero = async () => {
        if (jornalForm.cedulaObrero.length < 5) return;
        try {
            const res = await api.get(`/labor/obrero-balance/${fincaId}/${jornalForm.cedulaObrero}`);
            setObreroData({ cedula: res.data.obrero.cedula, nombres: res.data.obrero.nombres });
        } catch (err) {
            setObreroData({ cedula: '', nombres: '' });
            toast.error('Obrero no encontrado');
        }
    };

    const handleJornalSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/labor/jornal', { ...jornalForm, finca_id: fincaId });
            toast.success('Jornal registrado');
            setJornalForm({ cedulaObrero: '', actividad: '', valor: '', fecha: new Date().toISOString().split('T')[0] });
            setObreroData({ cedula: '', nombres: '' });
        } catch (err) {
            toast.error('Error al registrar jornal');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
            <div className="flex gap-4">
                <button
                    onClick={() => setView('insumos')}
                    className={`flex-1 py-4 rounded-3xl font-bold flex flex-col items-center gap-2 border-2 transition-all ${view === 'insumos' ? 'bg-white border-jungleGreen text-jungleGreen' : 'bg-white/50 border-transparent text-gray-400 opacity-60'}`}
                >
                    <ShoppingCart size={24} /> Registrar Insumos
                </button>
                <button
                    onClick={() => setView('jornales')}
                    className={`flex-1 py-4 rounded-3xl font-bold flex flex-col items-center gap-2 border-2 transition-all ${view === 'jornales' ? 'bg-white border-jungleGreen text-jungleGreen' : 'bg-white/50 border-transparent text-gray-400 opacity-60'}`}
                >
                    <Users size={24} /> Registrar Labores / Jornal
                </button>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-coffeeDark/5">
                {view === 'insumos' ? (
                    <form onSubmit={handleInsumoSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-full border-b border-gray-100 pb-4 mb-2">
                            <h3 className="text-xl font-serif font-bold text-coffeeDark">Nuevo Gasto de Insumos</h3>
                            <p className="text-sm text-gray-400 font-sans">Abonos, fertilizantes, herramientas, etc.</p>
                        </div>

                        <div className="md:col-span-2">
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Descripción del Artículo</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                placeholder="Ej: Bulto de Urea 50kg"
                                value={insumoForm.descripcion}
                                onChange={e => setInsumoForm({ ...insumoForm, descripcion: e.target.value })}
                                required
                            />
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Categoría</label>
                            <select
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                value={insumoForm.categoria}
                                onChange={e => setInsumoForm({ ...insumoForm, categoria: e.target.value })}
                            >
                                <option value="Abono">Abono</option>
                                <option value="Herramienta">Herramienta</option>
                                <option value="Fungicida">Fungicida</option>
                                <option value="Foliar">Foliar</option>
                                <option value="Otros">Otros</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Fecha de Compra</label>
                            <input
                                type="date"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                value={insumoForm.fecha}
                                onChange={e => setInsumoForm({ ...insumoForm, fecha: e.target.value })}
                                required
                            />
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Cantidad</label>
                            <input
                                type="number"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                placeholder="0"
                                value={insumoForm.cantidad}
                                onChange={e => setInsumoForm({ ...insumoForm, cantidad: e.target.value })}
                                required
                            />
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Valor Unitario</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                                <input
                                    type="number"
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                    placeholder="0.00"
                                    value={insumoForm.valor_unitario}
                                    onChange={e => setInsumoForm({ ...insumoForm, valor_unitario: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2 pt-4">
                            <button type="submit" disabled={loading} className="w-full btn-primary py-4 shadow-lg hover:shadow-xl active:scale-[0.98]">
                                {loading ? 'Registrando...' : 'Guardar Gasto de Insumo'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleJornalSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-full border-b border-gray-100 pb-4 mb-2">
                            <h3 className="text-xl font-serif font-bold text-coffeeDark">Registro de Labor Individual</h3>
                            <p className="text-sm text-gray-400 font-sans">Pago de jornales diarios por actividad.</p>
                        </div>

                        <div className="md:col-span-2">
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Cédula del Obrero</label>
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                                    <input
                                        type="text"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                        placeholder="Ingrese cédula para buscar"
                                        value={jornalForm.cedulaObrero}
                                        onChange={e => setJornalForm({ ...jornalForm, cedulaObrero: e.target.value })}
                                        onBlur={buscarObrero}
                                        required
                                    />
                                </div>
                            </div>
                            {obreroData.nombres && (
                                <div className="mt-2 p-3 bg-green-50 rounded-xl flex items-center gap-2 text-green-700 animate-in fade-in zoom-in duration-300">
                                    <CheckCircle2 size={16} />
                                    <span className="text-sm font-bold uppercase tracking-wide">Obrero: {obreroData.nombres}</span>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Actividad Realizada</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                placeholder="Ej: Guadaña, Desyerbe"
                                value={jornalForm.actividad}
                                onChange={e => setJornalForm({ ...jornalForm, actividad: e.target.value })}
                                required
                            />
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Fecha de Labor</label>
                            <input
                                type="date"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                value={jornalForm.fecha}
                                onChange={e => setJornalForm({ ...jornalForm, fecha: e.target.value })}
                                required
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Valor del Jornal</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                                <input
                                    type="number"
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                    placeholder="0.00"
                                    value={jornalForm.valor}
                                    onChange={e => setJornalForm({ ...jornalForm, valor: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2 pt-4">
                            <button
                                type="submit"
                                disabled={loading || !obreroData.nombres}
                                className="w-full btn-primary py-4 shadow-lg hover:shadow-xl active:scale-[0.98] disabled:opacity-50"
                            >
                                {loading ? 'Registrando...' : 'Registrar Labor Pendiente'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default GastosModule;
