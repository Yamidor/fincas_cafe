import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { X, CheckCircle2, AlertCircle, User, CreditCard, Home, Phone, Mail } from 'lucide-react';
import api from '../services/api';

const RegistroModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        nombres: '',
        cedula: '',
        direccion: '',
        telefono: '',
        correo: '',
        rol_solicitado: 'Obrero'
    });
    const [cedulaStatus, setCedulaStatus] = useState(null); // null, 'exists', 'available'
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (formData.cedula.length >= 7) {
            const timer = setTimeout(async () => {
                try {
                    const res = await api.get(`/registro/check-cedula/${formData.cedula}`);
                    if (res.data.exists) {
                        setCedulaStatus('exists');
                        toast.error(res.data.message);
                    } else {
                        setCedulaStatus('available');
                    }
                } catch (err) {
                    console.error(err);
                }
            }, 500);
            return () => clearTimeout(timer);
        } else {
            setCedulaStatus(null);
        }
    }, [formData.cedula]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (cedulaStatus === 'exists') return;

        setLoading(true);
        try {
            await api.post('/registro/solicitar', formData);
            toast.success('Solicitud enviada con éxito. El administrador la revisará.');
            onClose();
        } catch (err) {
            toast.error('Error al enviar la solicitud');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-coffeeDark/60 backdrop-blur-sm">
            <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-20"
                >
                    <X className="w-6 h-6 text-gray-500" />
                </button>

                <div className="bg-harvestGold p-6 text-white">
                    <h2 className="text-2xl font-serif font-bold">Solicitud de Registro</h2>
                    <p className="text-sm opacity-90">Únete a nuestra comunidad cafetera</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-4 max-h-[70vh] overflow-y-auto">
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Nombres Completos</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-harvestGold outline-none"
                                    value={formData.nombres}
                                    onChange={(e) => setFormData({ ...formData, nombres: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Número de Cédula</label>
                            <div className="relative">
                                <CreditCard className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    className={`w-full pl-10 pr-10 py-2 bg-gray-50 border ${cedulaStatus === 'exists' ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-2 focus:ring-harvestGold outline-none`}
                                    value={formData.cedula}
                                    onChange={(e) => setFormData({ ...formData, cedula: e.target.value })}
                                    required
                                />
                                {cedulaStatus === 'exists' && (
                                    <AlertCircle className="absolute right-3 top-3 text-red-500 w-5 h-5" />
                                )}
                                {cedulaStatus === 'available' && (
                                    <CheckCircle2 className="absolute right-3 top-3 text-green-500 w-5 h-5" />
                                )}
                            </div>
                            {cedulaStatus === 'exists' && (
                                <p className="text-[10px] text-red-500 mt-1 font-semibold italic">Este documento ya está registrado</p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Teléfono</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-harvestGold outline-none"
                                        value={formData.telefono}
                                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Tipo de Usuario</label>
                                <select
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-harvestGold outline-none appearance-none"
                                    value={formData.rol_solicitado}
                                    onChange={(e) => setFormData({ ...formData, rol_solicitado: e.target.value })}
                                >
                                    <option value="Obrero">Obrero</option>
                                    <option value="Caficultor">Caficultor</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Dirección de Residencia</label>
                            <div className="relative">
                                <Home className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-harvestGold outline-none"
                                    value={formData.direccion}
                                    onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Correo Electrónico (Opcional)</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                <input
                                    type="email"
                                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-harvestGold outline-none"
                                    value={formData.correo}
                                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || cedulaStatus === 'exists'}
                        className="w-full bg-harvestGold text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                    >
                        {loading ? 'Enviando...' : 'Enviar Solicitud'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegistroModal;
