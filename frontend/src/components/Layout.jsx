import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Home, Package, Users, Settings, Leaf, DollarSign, PieChart } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-jungleGreen text-white px-6 py-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2">
                <Leaf className="text-leafGreen w-8 h-8" />
                <h1 className="text-2xl font-serif font-bold tracking-tight">CaféAdmin</h1>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 border-l border-white/20 pl-6">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold">{user?.nombres}</p>
                        <p className="text-[10px] opacity-70 uppercase tracking-wider">{user?.rol}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        title="Cerrar Sesión"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

const Sidebar = () => {
    const { user } = useAuth();

    const menuItems = {
        Admin: [
            { icon: Home, label: 'Dashboard', path: '/admin' },
            { icon: Users, label: 'Usuarios', path: '/admin/users' },
            { icon: Users, label: 'Solicitudes', path: '/admin/solicitudes' },
        ],
        Caficultor: [
            { icon: Home, label: 'Mis Fincas', path: '/farmer' },
            { icon: PieChart, label: 'Balance Global', path: '/farmer/balance' },
        ],
        Obrero: [
            { icon: Home, label: 'Mi Panel', path: '/worker' },
            { icon: Package, label: 'Mi Cosecha', path: '/worker/cosecha' },
        ]
    };

    const navItems = menuItems[user?.rol] || [];

    return (
        <aside className="w-64 bg-white border-r border-coffeeDark/10 min-h-[calc(100vh-72px)] hidden md:block">
            <div className="p-6 space-y-2">
                {navItems.map((item, idx) => (
                    <Link
                        key={idx}
                        to={item.path}
                        className="flex items-center gap-3 px-4 py-3 text-coffeeDark hover:bg-parchment hover:text-jungleGreen rounded-xl transition-all group"
                    >
                        <item.icon className="w-5 h-5 opacity-60 group-hover:opacity-100" />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </div>
        </aside>
    );
};

export const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex flex-1">
                <Sidebar />
                <main className="flex-1 bg-parchment/30 p-4 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
