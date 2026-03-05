import { useState } from 'react';
import { toast } from 'sonner';
import { X, Trees, Ruler, Type } from 'lucide-react';
import api from '../services/api';

const FincaFormModal = ({ isOpen, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        hectareas: '',
        num_arboles: ''
    });
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/fincas', formData);
            toast.success('Finca registrada correctamente');
            onSuccess();
            onClose();
            setFormData({ nombre: '', hectareas: '', num_arboles: '' });
        } catch (err) {
            toast.error('Error al registrar finca');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-coffeeDark/60 backdrop-blur-sm">
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-20"
                >
                    <X className="w-6 h-6 text-gray-500" />
                </button>

                <div className="bg-jungleGreen p-6 text-white text-center">
                    <h2 className="text-2xl font-serif font-bold">Nueva Finca</h2>
                    <p className="text-sm opacity-80">Registra los datos de tu propiedad</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div>
                        <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">Nombre de la Finca</label>
                        <div className="relative">
                            <Type className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                placeholder="Ej: Hacienda La Esperanza"
                                value={formData.nombre}
                                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">Hectáreas</label>
                            <div className="relative">
                                <Ruler className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                    placeholder="0.00"
                                    value={formData.hectareas}
                                    onChange={(e) => setFormData({ ...formData, hectareas: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-gray-400 mb-1 block tracking-wider">N° de Árboles</label>
                            <div className="relative">
                                <Trees className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                <input
                                    type="number"
                                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen outline-none"
                                    placeholder="0"
                                    value={formData.num_arboles}
                                    onChange={(e) => setFormData({ ...formData, num_arboles: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-jungleGreen text-white py-3 rounded-xl font-bold hover:bg-leafGreen transition-all shadow-lg active:scale-95 disabled:opacity-50 mt-4"
                    >
                        {loading ? 'Registrando...' : 'Registrar Finca'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FincaFormModal;
