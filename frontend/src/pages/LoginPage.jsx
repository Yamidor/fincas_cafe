import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Coffee, User, Lock, ArrowRight } from 'lucide-react';
import RegistroModal from '../components/RegistroModal';

const LoginPage = () => {
    const [cedula, setCedula] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showRegister, setShowRegister] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const user = await login(cedula, password);
            toast.success(`Bienvenido de nuevo, ${user.nombres}`);

            // Redirigir según el rol
            if (user.rol === 'Admin') navigate('/admin');
            else if (user.rol === 'Caficultor') navigate('/farmer');
            else navigate('/worker');

        } catch (err) {
            toast.error(err.response?.data?.message || 'Error al iniciar sesión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-parchment flex items-center justify-center p-4">
            {/* Background Decor */}
            <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
                <div className="grid grid-cols-4 gap-8 rotate-12 -translate-y-20">
                    {[...Array(20)].map((_, i) => (
                        <Coffee key={i} size={120} className="text-coffeeDark" />
                    ))}
                </div>
            </div>

            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden relative z-10 border border-coffeeDark/5">
                <div className="bg-jungleGreen p-8 text-center text-white">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-leafGreen rounded-full mb-4 shadow-inner">
                        <Coffee size={40} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-serif font-bold">CaféAdmin</h1>
                    <p className="opacity-80 text-sm mt-2">Sistema de Gestión de Fincas Cafeteras</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Número de Cédula"
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen focus:border-transparent outline-none transition-all"
                                value={cedula}
                                onChange={(e) => setCedula(e.target.value)}
                                required
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="password"
                                placeholder="Contraseña"
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-jungleGreen focus:border-transparent outline-none transition-all"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-jungleGreen text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-leafGreen transition-all active:scale-95 shadow-lg disabled:opacity-50"
                    >
                        {loading ? 'Entrando...' : (
                            <>
                                Ingresar <ArrowRight size={20} />
                            </>
                        )}
                    </button>

                    <div className="text-center pt-2">
                        <p className="text-sm text-gray-500">
                            ¿No tienes una cuenta?{' '}
                            <button
                                type="button"
                                onClick={() => setShowRegister(true)}
                                className="text-harvestGold font-bold hover:underline"
                            >
                                Registrarme ahora
                            </button>
                        </p>
                    </div>
                </form>
            </div>

            <RegistroModal isOpen={showRegister} onClose={() => setShowRegister(false)} />
        </div>
    );
};

export default LoginPage;
