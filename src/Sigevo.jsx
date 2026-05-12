// Integración de Flujos SIGEVO (Ciudadano, JAC, Operador)
// Contiene la navegación principal y las vistas de las historias de usuario clave.

import React, { useState } from 'react';
import mapaImg from './assets/Mapa.png';

import {
    Truck, Search, AlertTriangle, CalendarPlus,
    ChevronRight, MapPin, Camera, CheckCircle,
    BookOpen, Info, Layers, ListTodo, Map as MapIcon,
    User, ChevronDown, Package, CalendarCheck, ShieldCheck,
    Hammer, Monitor, HelpCircle, Clock, Phone, Mail, Filter,
    TrendingUp, Download, CheckCircle2, BarChart3, PieChart,
    Flame, Crosshair, Lock, ArrowRight, X
} from 'lucide-react';

export default function App() {
    // Estado principal para controlar la navegación y los roles
    const [currentRoute, setCurrentRoute] = useState('home');
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    // Estado para manejar el rol actual del usuario ('ciudadano', 'operador', 'admin' o null si es invitado)
    const [userRole, setUserRole] = useState(null);
    const isLoggedIn = userRole !== null;

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
            {/* Navegación Pública */}
            <header className="bg-emerald-700 text-white shadow-md z-10 sticky top-0">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
                    <button
                        onClick={() => setCurrentRoute('home')}
                        className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                    >
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                            <Truck className="w-5 h-5 text-emerald-700" />
                        </div>
                        <h1 className="text-xl font-black tracking-wide">SIGEVO</h1>
                    </button>

                    <nav className="hidden md:flex gap-6 text-sm font-bold text-emerald-100 uppercase tracking-wider">
                        <button onClick={() => setCurrentRoute('home')} className={`hover:text-white transition-colors ${currentRoute === 'home' ? 'text-white border-b-2 border-white pb-1' : ''}`}>Inicio</button>

                        {/* Opciones exclusivas para ciudadanos logueados */}
                        {userRole === 'ciudadano' && (
                            <>
                                <button onClick={() => setCurrentRoute('agendar')} className={`hover:text-white transition-colors ${currentRoute === 'agendar' ? 'text-white border-b-2 border-white pb-1' : ''}`}>Agendar</button>
                                <button onClick={() => setCurrentRoute('consultar')} className={`hover:text-white transition-colors ${currentRoute === 'consultar' ? 'text-white border-b-2 border-white pb-1' : ''}`}>Consultar Estado</button>
                            </>
                        )}

                        <button onClick={() => setCurrentRoute('reporte-jac')} className={`hover:text-white transition-colors ${currentRoute === 'reporte-jac' ? 'text-white border-b-2 border-white pb-1' : ''}`}>Reporte JAC</button>
                        <button onClick={() => setCurrentRoute('orientacion')} className={`hover:text-white transition-colors ${currentRoute === 'orientacion' ? 'text-white border-b-2 border-white pb-1' : ''}`}>Guía</button>
                    </nav>

                    {/* Menú de Perfil / Login */}
                    <div className="relative">
                        {!isLoggedIn ? (
                            <button
                                onClick={() => setIsLoginModalOpen(true)}
                                className="flex items-center gap-2 bg-emerald-800 text-white px-5 py-2.5 rounded font-bold hover:bg-emerald-900 transition-colors focus:outline-none uppercase tracking-wider text-sm shadow-sm border border-emerald-600"
                            >
                                <User className="w-4 h-4" /> Iniciar Sesión
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                                    className="flex items-center gap-2 text-white hover:text-emerald-200 transition-colors focus:outline-none"
                                >
                                    <div className="w-9 h-9 bg-emerald-800 rounded-full flex items-center justify-center border border-emerald-600">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <ChevronDown className={`w-4 h-4 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isProfileMenuOpen && (
                                    <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Menú de Usuario</p>
                                        </div>
                                        <div className="py-2">
                                            <button
                                                onClick={() => { setUserRole('ciudadano'); setCurrentRoute('home'); setIsProfileMenuOpen(false); }}
                                                className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors flex items-center gap-3 uppercase tracking-wider"
                                            >
                                                <User className="w-4 h-4" /> Ciudadano
                                            </button>
                                            <button
                                                onClick={() => { setUserRole('operador'); setCurrentRoute('admin'); setIsProfileMenuOpen(false); }}
                                                className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors flex items-center gap-3 uppercase tracking-wider"
                                            >
                                                <ListTodo className="w-4 h-4" /> Operador
                                            </button>
                                            <button
                                                onClick={() => { setUserRole('admin'); setCurrentRoute('admin-stats'); setIsProfileMenuOpen(false); }}
                                                className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors flex items-center gap-3 uppercase tracking-wider"
                                            >
                                                <BarChart3 className="w-4 h-4" /> Administrador
                                            </button>
                                            <div className="border-t border-slate-100 mt-2 pt-2">
                                                <button
                                                    onClick={() => { setUserRole(null); setIsProfileMenuOpen(false); setCurrentRoute('home'); }}
                                                    className="w-full text-left px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3 uppercase tracking-wider"
                                                >
                                                    <Lock className="w-4 h-4" /> Cerrar Sesión
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Contenedor Principal de Vistas */}
            <main className="flex-1 flex flex-col">
                {currentRoute === 'home' && <HomeFlow navigate={setCurrentRoute} userRole={userRole} setIsLoginModalOpen={setIsLoginModalOpen} />}
                {currentRoute === 'agendar' && <AgendamientoFlow navigate={setCurrentRoute} />}
                {currentRoute === 'consultar' && <ConsultaMockFlow />}
                {currentRoute === 'reporte-jac' && <ReporteJacFlow />}
                {currentRoute === 'admin' && <AdminListFlow navigate={setCurrentRoute} userRole={userRole} />}
                {currentRoute === 'admin-map' && <AdminMapFlow navigate={setCurrentRoute} userRole={userRole} />}
                {currentRoute === 'admin-stats' && <AdminStatsFlow navigate={setCurrentRoute} userRole={userRole} />}
                {currentRoute === 'orientacion' && <OrientacionFlow navigate={setCurrentRoute} />}
            </main>

            {/* Modal Emergente de Login */}
            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
                onLogin={() => {
                    setUserRole('ciudadano');
                    setIsLoginModalOpen(false);
                }}
            />

        </div>
    );
}

// ==========================================
// 0. MODAL DE LOGIN (EMERGENTE)
// ==========================================
function LoginModal({ isOpen, onClose, onLogin }) {
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simular tiempo de carga de red
        setTimeout(() => {
            setIsLoading(false);
            onLogin();
        }, 1000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border-2 border-slate-900">

                <div className="bg-emerald-700 p-6 flex justify-between items-center border-b-2 border-slate-900">
                    <div className="flex items-center gap-2 text-white">
                        <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                            <Truck className="w-5 h-5 text-emerald-700" />
                        </div>
                        <h2 className="text-xl font-black tracking-wide">SIGEVO</h2>
                    </div>
                    <button onClick={onClose} className="text-emerald-200 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-8 bg-slate-50">
                    <div className="mb-8 text-center">
                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">Bienvenido</h3>
                        <p className="text-slate-500 font-medium text-sm">Ingresa tus credenciales para acceder al portal.(Para pruebas ingresa cualquier valor)</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">Documento o Correo</label>
                            <div className="relative">
                                <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                <input
                                    type="text"
                                    required
                                    placeholder="Ej: admin@sigevo.com"
                                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors text-slate-900 font-bold bg-white"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Contraseña</label>
                                <button type="button" className="text-[10px] font-bold text-emerald-700 hover:underline uppercase tracking-wider">¿Olvidaste tu clave?</button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors text-slate-900 font-bold bg-white"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-slate-900 hover:bg-emerald-800 text-white font-black py-4 rounded transition-colors uppercase tracking-widest flex items-center justify-center gap-2 mt-4 disabled:opacity-70 border-2 border-slate-900 hover:border-emerald-800"
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>Iniciar Sesión <ArrowRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-xs font-medium text-slate-500">
                            ¿No tienes cuenta? <button type="button" className="text-emerald-700 font-bold hover:underline uppercase tracking-wider ml-1">Regístrate</button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==========================================
// 1. FLUJO CIUDADANO: HOME MODIFICADO SEGÚN WIREFRAME
// ==========================================
function HomeFlow({ navigate, userRole, setIsLoginModalOpen }) {
    // Función para manejar rutas protegidas desde el Home
    const handleProtectedAction = (route) => {
        if (userRole) {
            navigate(route);
        } else {
            setIsLoginModalOpen(true);
        }
    };

    return (
        <div className="flex-1 animate-in fade-in duration-500 bg-slate-50 flex flex-col">

            {/* Hero Section */}
            <section className="pt-20 pb-16 px-4 md:px-8 max-w-7xl mx-auto w-full">
                <p className="text-emerald-700 font-bold uppercase tracking-widest text-xs mb-4">
                    San Cristóbal
                </p>
                <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
                    GESTIÓN DE RESIDUOS<br />
                    VOLUMINOSOS
                </h2>
                <div className="w-24 h-2 bg-slate-900 mt-8"></div>
            </section>

            {/* 4 Cards Grid Section (Wireframe Style) */}
            <section className="w-full border-y border-slate-300 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

                    {/* Card 1: Solicitar */}
                    <div className="p-8 border-b md:border-b-0 md:border-r border-slate-300 flex flex-col hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => handleProtectedAction('agendar')}>
                        <div className="flex justify-between items-start mb-16">
                            <Truck className="w-8 h-8 text-emerald-700 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-black text-slate-400">01</span>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-6 leading-tight">SOLICITAR<br />RECOLECCIÓN</h3>
                        <span className="mt-auto text-left text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-emerald-700 pb-1 w-max group-hover:text-emerald-700 transition-colors">
                            Iniciar Trámite
                        </span>
                    </div>

                    {/* Card 2: Consultar */}
                    <div className="p-8 border-b md:border-b-0 lg:border-r border-slate-300 flex flex-col hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => handleProtectedAction('consultar')}>
                        <div className="flex justify-between items-start mb-16">
                            <Search className="w-8 h-8 text-emerald-700 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-black text-slate-400">02</span>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-6 leading-tight">CONSULTAR<br />ESTADO</h3>
                        <span className="mt-auto text-left text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-emerald-700 pb-1 w-max group-hover:text-emerald-700 transition-colors">
                            Rastrear Solicitud
                        </span>
                    </div>

                    {/* Card 3: Reportar */}
                    <div className="p-8 border-b lg:border-b-0 lg:border-r border-slate-300 flex flex-col hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => navigate('reporte-jac')}>
                        <div className="flex justify-between items-start mb-16">
                            <AlertTriangle className="w-8 h-8 text-emerald-700 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-black text-slate-400">03</span>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-6 leading-tight">REPORTAR PUNTO<br />CRÍTICO</h3>
                        <span className="mt-auto text-left text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-emerald-700 pb-1 w-max group-hover:text-emerald-700 transition-colors">
                            Enviar Reporte
                        </span>
                    </div>

                    {/* Card 4: Orientación */}
                    <div className="p-8 flex flex-col hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => navigate('orientacion')}>
                        <div className="flex justify-between items-start mb-16">
                            <Info className="w-8 h-8 text-emerald-700 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-black text-slate-400">04</span>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-6 leading-tight">ORIENTACIÓN<br />CIUDADANA</h3>
                        <span className="mt-auto text-left text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-emerald-700 pb-1 w-max group-hover:text-emerald-700 transition-colors">
                            Ver Guía
                        </span>
                    </div>

                </div>
            </section>

            {/* Map Section */}
            <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full flex-1">
                <div className="flex flex-col lg:flex-row border border-slate-900 bg-white shadow-sm min-h-[500px]">

                    {/* Left Panel: Info */}
                    <div className="lg:w-[35%] p-10 border-b lg:border-b-0 lg:border-r border-slate-900 bg-white flex flex-col">
                        <p className="text-xs uppercase font-bold tracking-widest text-emerald-700 mb-4">
                            Sectorización
                        </p>
                        <h3 className="text-4xl font-black text-slate-900 mb-6 leading-none">
                            ÁREA DE<br />COBERTURA
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed mb-12">
                            Nuestro servicio opera en cuadrantes específicos para garantizar la eficiencia. Verifique si su ubicación se encuentra dentro del perímetro de recolección programada.
                        </p>

                        <ul className="space-y-4 mt-auto">
                            <li className="flex justify-between items-center text-xs font-bold text-slate-900 border-b border-slate-100 pb-3">
                                <span className="tracking-widest">ZONA NORTE</span>
                                <span className="text-slate-500">LUN - MIE</span>
                            </li>
                            <li className="flex justify-between items-center text-xs font-bold text-slate-900 border-b border-slate-100 pb-3">
                                <span className="tracking-widest">ZONA SUR</span>
                                <span className="text-slate-500">MAR - JUE</span>
                            </li>
                            <li className="flex justify-between items-center text-xs font-bold text-slate-900 pb-2">
                                <span className="tracking-widest">ZONA CENTRO</span>
                                <span className="text-slate-500">VIE - SAB</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right Panel: Map Image */}
                    <div className="lg:w-[65%] relative flex items-center justify-center bg-slate-50 overflow-hidden min-h-[300px] lg:min-h-full">
                        <img
                            src={mapaImg}
                            alt="Mapa de Cobertura de San Cristóbal"

                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://placehold.co/800x600/f8fafc/0f172a?text=Mapa+No+Encontrado";
                            }}
                        />
                    </div>

                </div>
            </section>

            {/* Simplified Footer matching the design */}
            <footer className="border-t border-slate-300 bg-white py-6 px-4 md:px-8 mt-auto">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    <p>© 2026 SIGEVO INDUSTRIAL. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-emerald-700 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-emerald-700 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-emerald-700 transition-colors">System Status</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

// ==========================================
// 2. FLUJO CIUDADANO: AGENDAMIENTO (HU-1)
// ==========================================
function AgendamientoFlow({ navigate }) {
    const [step, setStep] = useState(1);

    return (
        <div className="max-w-3xl mx-auto py-10 px-4 w-full animate-in slide-in-from-right-8 duration-300">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

                <div className="bg-slate-50 p-6 border-b border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Nueva Solicitud</h2>
                    <p className="text-slate-500 text-sm mt-1">Completa los datos para programar tu servicio en San Cristóbal.</p>
                </div>

                {/* Indicador de Pasos (Stepper) */}
                {step < 4 && (
                    <div className="flex border-b border-slate-200 bg-white text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400">
                        <div className={`flex-1 p-3 sm:p-4 text-center border-r border-slate-200 transition-colors ${step === 1 ? 'text-emerald-700 bg-emerald-50 border-b-2 border-b-emerald-700' : ''}`}>1. Tus Datos</div>
                        <div className={`flex-1 p-3 sm:p-4 text-center border-r border-slate-200 transition-colors ${step === 2 ? 'text-emerald-700 bg-emerald-50 border-b-2 border-b-emerald-700' : ''}`}>2. Dirección</div>
                        <div className={`flex-1 p-3 sm:p-4 text-center transition-colors ${step === 3 ? 'text-emerald-700 bg-emerald-50 border-b-2 border-b-emerald-700' : ''}`}>3. Detalles</div>
                    </div>
                )}

                {/* PASO 1: TUS DATOS */}
                {step === 1 && (
                    <div className="p-6 md:p-8 space-y-5 animate-in fade-in">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Nombre Completo</label>
                                <input type="text" placeholder="Ej: Juan Pérez" className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Número de Cédula</label>
                                <input type="text" placeholder="Ej: 1020304050" className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Correo Electrónico</label>
                                <input type="email" placeholder="Ej: juan@email.com" className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Teléfono Celular</label>
                                <input type="text" placeholder="Ej: 3001234567" className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button
                                onClick={() => setStep(2)}
                                className="bg-emerald-700 text-white font-bold px-8 py-3 rounded hover:bg-emerald-800 transition-colors uppercase tracking-wider flex items-center gap-2"
                            >
                                Siguiente <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}

                {/* PASO 2: TU DIRECCIÓN */}
                {step === 2 && (
                    <div className="p-6 md:p-8 space-y-5 animate-in fade-in slide-in-from-right-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Barrio</label>
                            <select className="w-full border-2 border-slate-200 rounded p-3 bg-white focus:border-emerald-700 outline-none transition-colors">
                                <option>Selecciona tu barrio...</option>
                                <option>20 de Julio</option>
                                <option>San Blas</option>
                                <option>La Victoria</option>
                                <option>Juan Rey</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Dirección Exacta</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                                <input type="text" placeholder="Ej: Cra 4 # 11-20 Sur" className="w-full pl-10 pr-3 py-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Indicaciones Adicionales</label>
                            <textarea rows="2" placeholder="Ej: Casa esquinera de tres pisos, rejas negras..." className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors"></textarea>
                        </div>

                        <div className="pt-4 flex justify-between items-center">
                            <button onClick={() => setStep(1)} className="text-slate-500 font-bold hover:text-slate-800 transition-colors uppercase tracking-wider text-sm">
                                Atrás
                            </button>
                            <button
                                onClick={() => setStep(3)}
                                className="bg-emerald-700 text-white font-bold px-8 py-3 rounded hover:bg-emerald-800 transition-colors uppercase tracking-wider flex items-center gap-2"
                            >
                                Siguiente <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}

                {/* PASO 3: DETALLES DE RECOLECCIÓN */}
                {step === 3 && (
                    <div className="p-6 md:p-8 space-y-5 animate-in fade-in slide-in-from-right-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Tipo de Residuo</label>
                                <select className="w-full border-2 border-slate-200 rounded p-3 bg-white focus:border-emerald-700 outline-none transition-colors">
                                    <option>Selecciona una opción...</option>
                                    <option>Muebles viejos / Colchones</option>
                                    <option>Escombros</option>
                                    <option>Aparatos Eléctricos y Electrónicos (RAEE)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Cantidad Aproximada</label>
                                <input type="text" placeholder="Ej: 2 colchones / 5 lonas" className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">Sube una Foto (Opcional)</label>
                            <div className="border-2 border-dashed border-slate-300 rounded p-8 text-center hover:bg-slate-50 cursor-pointer transition-colors">
                                <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                                <p className="text-sm text-slate-600 font-bold">Haz clic para subir una foto</p>
                                <p className="text-xs text-slate-400 mt-1">JPG, PNG (Máx 5MB)</p>
                            </div>
                        </div>

                        <div className="pt-4 flex justify-between items-center">
                            <button onClick={() => setStep(2)} className="text-slate-500 font-bold hover:text-slate-800 transition-colors uppercase tracking-wider text-sm">
                                Atrás
                            </button>
                            <button
                                onClick={() => setStep(4)}
                                className="bg-emerald-700 text-white font-bold px-8 py-3 rounded hover:bg-emerald-800 transition-colors uppercase tracking-wider"
                            >
                                Confirmar Solicitud
                            </button>
                        </div>
                    </div>
                )}

                {/* PASO 4: CONFIRMACIÓN EXITOSA */}
                {step === 4 && (
                    <div className="p-10 text-center animate-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-emerald-700" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">¡Solicitud Registrada!</h3>
                        <p className="text-slate-600 mb-6">Tu agendamiento ha sido recibido exitosamente por el operador de aseo.</p>

                        <div className="bg-slate-50 border border-slate-200 rounded p-6 mb-8 inline-block">
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Código de Seguimiento</p>
                            <p className="text-3xl font-black text-emerald-800 tracking-widest">SIG-089</p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button onClick={() => navigate('consultar')} className="bg-emerald-700 text-white px-6 py-3 rounded font-bold hover:bg-emerald-800 transition-colors uppercase tracking-wider text-sm">
                                Rastrear Estado
                            </button>
                            <button onClick={() => navigate('home')} className="bg-white border-2 border-slate-200 text-slate-700 px-6 py-3 rounded font-bold hover:bg-slate-50 transition-colors uppercase tracking-wider text-sm">
                                Volver al Inicio
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ==========================================
// 3. FLUJO JAC: REPORTE COMUNITARIO (HU-8)
// ==========================================
function ReporteJacFlow() {
    const [reported, setReported] = useState(false);

    return (
        <div className="max-w-4xl mx-auto py-16 px-4 w-full animate-in slide-in-from-bottom-8 duration-300">

            {/* Header Section */}
            <section className="text-center mb-12">
                <p className="text-emerald-700 font-bold uppercase tracking-widest text-xs mb-4">
                    Alerta Temprana
                </p>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-4">
                    Reporte Comunitario (JAC)
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
                    Módulo exclusivo para Juntas de Acción Comunal. Reporte puntos críticos de acumulación clandestina para activar alertas prioritarias a la UAESP.
                </p>
            </section>

            {!reported ? (
                <div className="bg-white border-2 border-slate-200 rounded-xl shadow-sm overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2">

                        {/* Columna Izquierda: Información */}
                        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-slate-200 space-y-6">
                            <div className="flex items-center gap-3 mb-6 border-b-2 border-slate-100 pb-3">
                                <AlertTriangle className="w-6 h-6 text-emerald-700" />
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Información del Reporte</h3>
                            </div>

                            {/* 1. Información de Contacto (JAC) */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Nombre del Contacto (JAC)</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                                    <input type="text" placeholder="Ej: Juan Pérez" className="w-full pl-10 pr-3 py-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Teléfono</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                                        <input type="text" placeholder="Ej: 3001234567" className="w-full pl-10 pr-3 py-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Correo Electrónico</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                                        <input type="email" placeholder="Ej: lider@jac.com" className="w-full pl-10 pr-3 py-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                                    </div>
                                </div>
                            </div>

                            <div className="w-full h-px bg-slate-100 my-2"></div>

                            {/* 2. Información del Residuo */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Sector / Barrio</label>
                                    <select className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors bg-white">
                                        <option>Seleccionar sector...</option>
                                        <option>20 de Julio</option>
                                        <option>San Blas</option>
                                        <option>La Victoria</option>
                                        <option>Juan Rey</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Tipo de Residuo</label>
                                    <select className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors bg-white">
                                        <option>Seleccionar tipo...</option>
                                        <option>Escombros</option>
                                        <option>Muebles / Enseres</option>
                                        <option>Mixto (Varios)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Ubicación del Arrojo</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                                    <input type="text" placeholder="Ej: Esquina del parque La Victoria" className="w-full pl-10 pr-3 py-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Descripción</label>
                                <textarea rows="3" placeholder="Describe el volumen aproximado y la situación..." className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none transition-colors resize-none"></textarea>
                            </div>
                        </div>

                        {/* Columna Derecha: Evidencia */}
                        <div className="p-8 md:p-10 bg-slate-50 flex flex-col">
                            <div className="flex items-center gap-3 mb-6 border-b-2 border-slate-100 pb-3">
                                <Camera className="w-6 h-6 text-emerald-700" />
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Evidencia Fotográfica</h3>
                            </div>

                            <div className="flex-1 border-2 border-dashed border-slate-300 bg-white rounded-lg flex flex-col items-center justify-center p-8 text-center hover:border-emerald-500 cursor-pointer transition-colors min-h-[250px]">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                                    <Camera className="w-8 h-8 text-slate-400" />
                                </div>
                                <span className="text-slate-900 font-black uppercase tracking-wider mb-2">Subir Fotografía</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">JPG, PNG (Máx 5MB)</span>
                            </div>
                        </div>

                    </div>

                    {/* Botón de Acción */}
                    <div className="p-8 border-t border-slate-200 bg-white text-center">
                        <button
                            onClick={() => setReported(true)}
                            className="w-full sm:w-auto bg-emerald-800 text-white font-black px-12 py-4 rounded hover:bg-slate-900 transition-colors flex items-center justify-center gap-3 uppercase tracking-widest mx-auto"
                        >
                            <AlertTriangle className="w-5 h-5" />
                            Generar Alerta
                        </button>
                    </div>
                </div>
            ) : (
                <div className="bg-white border-2 border-emerald-200 p-12 text-center animate-in zoom-in rounded-xl shadow-sm max-w-2xl mx-auto">
                    <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-12 h-12 text-emerald-600" />
                    </div>
                    <h3 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Reporte Enviado</h3>
                    <p className="text-slate-600 mb-8 text-lg font-medium">La alerta ha sido notificada al administrador y al operador de la zona para su inspección.</p>
                    <div className="bg-slate-50 border-2 border-slate-200 rounded p-4 mb-8 inline-block">
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">ID del Reporte</p>
                        <p className="text-2xl font-black text-emerald-800 tracking-widest">JAC-402</p>
                    </div>
                    <br />
                    <button onClick={() => setReported(false)} className="text-emerald-700 font-bold hover:text-emerald-900 transition-colors uppercase tracking-widest text-sm border-b-2 border-emerald-700 pb-1">
                        Hacer otro reporte
                    </button>
                </div>
            )}
        </div>
    );
}

// ==========================================
// 4. FLUJO OPERADOR: GESTIÓN DE ZONA (HU-3)
// ==========================================
function AdminListFlow({ navigate, userRole }) {
    // Estado para los filtros
    const [filtroEstado, setFiltroEstado] = useState('Todos');
    const [filtroBarrio, setFiltroBarrio] = useState('Todos');
    const [filtroPrioridad, setFiltroPrioridad] = useState('Todas');
    const [ordenarPor, setOrdenarPor] = useState('Más recientes');

    // Estado para Modal de Gestión
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [isManageModalOpen, setIsManageModalOpen] = useState(false);

    const mockRequests = [
        { id: 'SIG-088', address: 'Cll 27 Sur # 2-10', barrio: '20 de Julio', type: 'Escombros', status: 'Pendiente', priority: 'Alta', date: '2026-05-12' },
        { id: 'SIG-087', address: 'Tv 3 Este # 30-40 Sur', barrio: 'La Victoria', type: 'Colchones', status: 'En camino', priority: 'Media', date: '2026-05-11' },
        { id: 'SIG-086', address: 'Cra 4 # 11-20 Sur', barrio: 'San Blas', type: 'Muebles', status: 'Pendiente', priority: 'Baja', date: '2026-05-10' },
        { id: 'SIG-089', address: 'Cll 10 Sur # 5-15', barrio: '20 de Julio', type: 'RAEE', status: 'Atendido', priority: 'Media', date: '2026-05-09' },
        { id: 'SIG-090', address: 'Cra 7 # 15-30 Sur', barrio: 'Juan Rey', type: 'Escombros', status: 'Pendiente', priority: 'Alta', date: '2026-05-13' },
    ];

    // Aplicar filtros dinámicos
    const filteredRequests = mockRequests.filter(req => {
        return (filtroEstado === 'Todos' || req.status === filtroEstado) &&
            (filtroBarrio === 'Todos' || req.barrio === filtroBarrio) &&
            (filtroPrioridad === 'Todas' || req.priority === filtroPrioridad);
    }).sort((a, b) => {
        if (ordenarPor === 'Más recientes') {
            return new Date(b.date) - new Date(a.date);
        } else {
            return new Date(a.date) - new Date(b.date);
        }
    });

    const handleManageClick = (req) => {
        setSelectedRequest(req);
        setIsManageModalOpen(true);
    };

    return (
        <div className="flex-1 flex bg-slate-50 animate-in fade-in">
            {/* Sidebar Admin Simulado */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex z-20">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="font-black text-lg tracking-wide uppercase">
                        {userRole === 'admin' ? 'Panel Administrador' : 'Panel Operador'}
                    </h2>
                    <p className="text-xs text-slate-400 tracking-wider">San Cristóbal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {userRole === 'operador' && (
                        <button onClick={() => navigate('admin')} className="w-full bg-emerald-800 text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                            <ListTodo className="w-5 h-5" /> Solicitudes Activas
                        </button>
                    )}
                    {userRole === 'admin' && (
                        <>
                            <button onClick={() => navigate('admin-map')} className="w-full text-slate-400 hover:bg-slate-800 hover:text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                                <Flame className="w-5 h-5" /> Mapa de Calor
                            </button>
                            <button onClick={() => navigate('admin-stats')} className="w-full text-slate-400 hover:bg-slate-800 hover:text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                                <BarChart3 className="w-5 h-5" /> Estadísticas
                            </button>
                        </>
                    )}
                </nav>
                <button onClick={() => navigate('home')} className="p-4 text-slate-400 hover:text-white text-xs font-bold tracking-widest text-left border-t border-slate-800 uppercase transition-colors">
                    &larr; Volver al Portal
                </button>
            </aside>

            {/* Main Content Admin */}
            <div className="flex-1 p-8 overflow-y-auto relative">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 max-w-6xl mx-auto gap-4">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Gestión de Solicitudes</h2>
                        <p className="text-slate-500 font-medium mt-1">Visualiza y actualiza el estado de las recolecciones.</p>
                    </div>
                </div>

                {/* Barra de Filtros (Basado en el wireframe) */}
                <div className="bg-white border-2 border-slate-200 rounded p-6 mb-8 max-w-6xl mx-auto shadow-sm">
                    <div className="flex items-center gap-2 mb-5">
                        <Filter className="w-5 h-5 text-emerald-700" />
                        <h3 className="font-black text-slate-900 uppercase tracking-tight">Filtros de Búsqueda</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-wider">Estado</label>
                            <select
                                value={filtroEstado}
                                onChange={(e) => setFiltroEstado(e.target.value)}
                                className="w-full p-2.5 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none text-sm font-bold text-slate-800 bg-white"
                            >
                                <option>Todos</option>
                                <option>Pendiente</option>
                                <option>En camino</option>
                                <option>Atendido</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-wider">Barrio</label>
                            <select
                                value={filtroBarrio}
                                onChange={(e) => setFiltroBarrio(e.target.value)}
                                className="w-full p-2.5 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none text-sm font-bold text-slate-800 bg-white"
                            >
                                <option>Todos</option>
                                <option>20 de Julio</option>
                                <option>San Blas</option>
                                <option>La Victoria</option>
                                <option>Juan Rey</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-wider">Prioridad</label>
                            <select
                                value={filtroPrioridad}
                                onChange={(e) => setFiltroPrioridad(e.target.value)}
                                className="w-full p-2.5 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none text-sm font-bold text-slate-800 bg-white"
                            >
                                <option>Todas</option>
                                <option>Alta</option>
                                <option>Media</option>
                                <option>Baja</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-wider">Ordenar por</label>
                            <select
                                value={ordenarPor}
                                onChange={(e) => setOrdenarPor(e.target.value)}
                                className="w-full p-2.5 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none text-sm font-bold text-slate-800 bg-white"
                            >
                                <option>Más recientes</option>
                                <option>Más antiguos</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Tabla de Resultados */}
                <div className="bg-white shadow-sm border-2 border-slate-200 max-w-6xl mx-auto rounded overflow-hidden">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 border-b-2 border-slate-200 text-slate-900">
                            <tr>
                                <th className="p-4 font-black uppercase tracking-wider">ID / Fecha</th>
                                <th className="p-4 font-black uppercase tracking-wider">Barrio</th>
                                <th className="p-4 font-black uppercase tracking-wider hidden sm:table-cell">Dirección</th>
                                <th className="p-4 font-black uppercase tracking-wider">Residuo</th>
                                <th className="p-4 font-black uppercase tracking-wider text-center">Prioridad</th>
                                <th className="p-4 font-black uppercase tracking-wider text-center">Estado</th>
                                <th className="p-4 font-black uppercase tracking-wider text-right">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.map((req) => (
                                <tr key={req.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                    <td className="p-4">
                                        <span className="font-bold text-slate-900 block">{req.id}</span>
                                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{req.date}</span>
                                    </td>
                                    <td className="p-4 font-medium">{req.barrio}</td>
                                    <td className="p-4 truncate max-w-[150px] hidden sm:table-cell">{req.address}</td>
                                    <td className="p-4">{req.type}</td>
                                    <td className="p-4 text-center">
                                        <span className={`inline-block px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest ${req.priority === 'Alta' ? 'text-red-700 bg-red-100' : req.priority === 'Media' ? 'text-amber-700 bg-amber-100' : 'text-slate-700 bg-slate-100'}`}>
                                            {req.priority}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center">
                                        <span className={`inline-block px-3 py-1 border-2 rounded text-[10px] font-black uppercase tracking-widest ${req.status === 'En camino' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                            req.status === 'Atendido' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                'bg-slate-50 text-slate-600 border-slate-200'
                                            }`}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => handleManageClick(req)}
                                            className="text-emerald-700 font-bold hover:underline uppercase text-[11px] tracking-wider"
                                        >
                                            Gestionar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-slate-500 font-bold uppercase tracking-wider">
                                        No se encontraron solicitudes con estos filtros.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Modal de Gestión de Solicitudes */}
                <ManageRequestModal
                    isOpen={isManageModalOpen}
                    onClose={() => setIsManageModalOpen(false)}
                    request={selectedRequest}
                />

            </div>
        </div>
    );
}

// ==========================================
// COMPONENTE: MODAL DE GESTIÓN (RECOLECCIÓN)
// ==========================================
function ManageRequestModal({ isOpen, onClose, request }) {
    const [newStatus, setNewStatus] = useState(request?.status || 'Pendiente');

    // Actualizar el estado local cuando cambia la request seleccionada
    React.useEffect(() => {
        if (request) setNewStatus(request.status);
    }, [request]);

    if (!isOpen || !request) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white border-2 border-slate-900 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">

                {/* Header Modal */}
                <div className="bg-slate-50 border-b-2 border-slate-200 p-6 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Gestión de Recolección</h2>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">ID de Solicitud:</span>
                            <span className="text-slate-600 font-black tracking-widest">{request.id}</span>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-900 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Contenido Modal */}
                <div className="p-6 md:p-8 space-y-8">

                    {/* Datos del Servicio */}
                    <div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Datos del Servicio</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-slate-50 border-2 border-slate-200 rounded p-4">
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Fecha</p>
                                <p className="text-sm font-black text-slate-800">{request.date}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Barrio</p>
                                <p className="text-sm font-black text-slate-800">{request.barrio}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Prioridad</p>
                                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${request.priority === 'Alta' ? 'text-red-700 bg-red-100' : request.priority === 'Media' ? 'text-amber-700 bg-amber-100' : 'text-slate-700 bg-slate-100'}`}>
                                    {request.priority}
                                </span>
                            </div>
                            <div className="col-span-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Dirección</p>
                                <p className="text-sm font-black text-slate-800">{request.address}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Tipo de Residuo</p>
                                <p className="text-sm font-black text-slate-800">{request.type}</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Actualizar Estado */}
                        <div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Actualizar Estado</h3>
                            <select
                                value={newStatus}
                                onChange={(e) => setNewStatus(e.target.value)}
                                className="w-full p-3 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none text-sm font-bold text-slate-800 bg-white cursor-pointer hover:border-emerald-500 transition-colors"
                            >
                                <option value="Pendiente">Pendiente</option>
                                <option value="En camino">En camino</option>
                                <option value="Atendido">Atendido</option>
                            </select>
                        </div>

                        {/* Subir Evidencia */}
                        <div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Subir Evidencia (Fotografía)</h3>
                            <div className="border-2 border-dashed border-slate-300 rounded p-6 flex flex-col items-center justify-center text-slate-400 hover:text-emerald-700 hover:border-emerald-500 hover:bg-slate-50 transition-colors cursor-pointer">
                                <Camera className="w-8 h-8 mb-2" />
                                <span className="text-[10px] font-black uppercase tracking-wider">Añadir Archivo</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer Modal */}
                <div className="bg-slate-50 border-t-2 border-slate-200 p-6 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-3 border-2 border-slate-300 text-slate-600 font-black rounded hover:bg-slate-100 transition-colors uppercase tracking-widest text-xs"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 bg-emerald-700 text-white font-black rounded hover:bg-emerald-800 transition-colors uppercase tracking-widest text-xs border-2 border-emerald-700"
                    >
                        Guardar Cambios
                    </button>
                </div>

            </div>
        </div>
    );
}

// ==========================================
// 4A. FLUJO ADMIN: MAPA DE CALOR (HU-4 NUEVO BASADO EN WIREFRAME)
// ==========================================
function AdminMapFlow({ navigate, userRole }) {
    const puntosCriticos = [
        { id: 'PT-042', sector: 'La Victoria', reportes: 24, riesgo: 'Alto' },
        { id: 'PT-089', sector: '20 de Julio', reportes: 15, riesgo: 'Medio' },
        { id: 'PT-104', sector: 'San Blas', reportes: 8, riesgo: 'Bajo' },
        { id: 'PT-112', sector: 'Juan Rey', reportes: 5, riesgo: 'Bajo' },
    ];

    return (
        <div className="flex-1 flex bg-slate-50 animate-in fade-in">
            {/* Sidebar Admin Simulado */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex z-20">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="font-black text-lg tracking-wide uppercase">
                        {userRole === 'admin' ? 'Panel Administrador' : 'Panel Operador'}
                    </h2>
                    <p className="text-xs text-slate-400 tracking-wider">San Cristóbal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {userRole === 'operador' && (
                        <button onClick={() => navigate('admin')} className="w-full text-slate-400 hover:bg-slate-800 hover:text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                            <ListTodo className="w-5 h-5" /> Solicitudes Activas
                        </button>
                    )}
                    {userRole === 'admin' && (
                        <>
                            <button onClick={() => navigate('admin-map')} className="w-full bg-emerald-800 text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                                <Flame className="w-5 h-5" /> Mapa de Calor
                            </button>
                            <button onClick={() => navigate('admin-stats')} className="w-full text-slate-400 hover:bg-slate-800 hover:text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                                <BarChart3 className="w-5 h-5" /> Estadísticas
                            </button>
                        </>
                    )}
                </nav>
                <button onClick={() => navigate('home')} className="p-4 text-slate-400 hover:text-white text-xs font-bold tracking-widest text-left border-t border-slate-800 uppercase transition-colors">
                    &larr; Volver al Portal
                </button>
            </aside>

            {/* Main Content Dashboard */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto">

                {/* Header Dashboard */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 max-w-7xl mx-auto gap-4">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Mapa de Calor</h2>
                        <p className="text-slate-500 font-medium mt-1">Identificación de puntos críticos (HU-4).</p>
                    </div>
                    <button className="bg-slate-900 text-white px-6 py-2.5 rounded font-bold flex items-center gap-2 text-sm tracking-wider uppercase hover:bg-slate-800 transition-colors shadow-sm">
                        <Download className="w-4 h-4" /> Exportar Mapa
                    </button>
                </div>

                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">

                    {/* Left Column: Filters & List */}
                    <div className="lg:w-1/3 space-y-6">

                        {/* Filter Card */}
                        <div className="bg-white border-2 border-slate-200 rounded p-6 shadow-sm">
                            <h3 className="font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-2">
                                <Filter className="w-5 h-5 text-emerald-700" /> Filtros
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-wider">Zona / Barrio</label>
                                    <select className="w-full p-2.5 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none text-sm font-bold text-slate-800 bg-white">
                                        <option>Todas las Zonas</option>
                                        <option>La Victoria</option>
                                        <option>20 de Julio</option>
                                        <option>San Blas</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-wider">Período</label>
                                    <select className="w-full p-2.5 border-2 border-slate-200 rounded focus:border-emerald-700 outline-none text-sm font-bold text-slate-800 bg-white">
                                        <option>Últimos 30 días</option>
                                        <option>Últimos 3 meses</option>
                                        <option>Este año</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Critical Points List */}
                        <div className="bg-white border-2 border-slate-200 rounded shadow-sm overflow-hidden flex flex-col h-full max-h-[500px]">
                            <div className="p-4 border-b-2 border-slate-200 bg-slate-50">
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Puntos Detectados ({puntosCriticos.length})</h3>
                            </div>
                            <div className="p-4 space-y-3 overflow-y-auto flex-1">
                                {puntosCriticos.map((punto, i) => (
                                    <div key={i} className="border-2 border-slate-100 rounded p-4 hover:border-emerald-500 transition-colors cursor-pointer group">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-black text-slate-900 uppercase tracking-wide group-hover:text-emerald-700 transition-colors">{punto.id}</span>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${punto.riesgo === 'Alto' ? 'bg-red-100 text-red-700' :
                                                punto.riesgo === 'Medio' ? 'bg-amber-100 text-amber-700' :
                                                    'bg-emerald-100 text-emerald-700'
                                                }`}>
                                                {punto.riesgo}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {punto.sector}</span>
                                            <span className="text-slate-700">{punto.reportes} reportes</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Heatmap Visualization */}
                    <div className="lg:w-2/3 bg-slate-100 border-2 border-slate-200 rounded min-h-[500px] lg:min-h-[700px] relative overflow-hidden flex items-center justify-center shadow-sm">

                        {/* Base Grid simulating Map */}
                        <div
                            className="absolute inset-0 opacity-20 z-0"
                            style={{
                                backgroundImage: 'linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)',
                                backgroundSize: '30px 30px'
                            }}
                        ></div>

                        {/* Heatmap Simulation Nodes (CSS based) */}
                        <div className="absolute z-10 w-full h-full pointer-events-none">

                            {/* High Risk Point (PT-042) */}
                            <div className="absolute top-[30%] left-[40%] flex flex-col items-center">
                                <div className="absolute w-48 h-48 bg-red-600 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
                                <div className="absolute w-24 h-24 bg-red-500 rounded-full blur-2xl opacity-60 -z-10"></div>
                                <Crosshair className="w-8 h-8 text-red-700 opacity-80" />
                                <span className="mt-1 bg-white border border-red-200 px-2 py-0.5 rounded text-[10px] font-black text-red-700 tracking-widest shadow-sm">PT-042</span>
                            </div>

                            {/* Medium Risk Point (PT-089) */}
                            <div className="absolute top-[60%] left-[65%] flex flex-col items-center">
                                <div className="absolute w-32 h-32 bg-amber-500 rounded-full blur-2xl opacity-40 -z-10"></div>
                                <Crosshair className="w-6 h-6 text-amber-600 opacity-80" />
                                <span className="mt-1 bg-white border border-amber-200 px-2 py-0.5 rounded text-[10px] font-black text-amber-700 tracking-widest shadow-sm">PT-089</span>
                            </div>

                            {/* Low Risk Point (PT-104) */}
                            <div className="absolute top-[20%] left-[75%] flex flex-col items-center">
                                <div className="absolute w-20 h-20 bg-emerald-500 rounded-full blur-xl opacity-30 -z-10"></div>
                                <Crosshair className="w-5 h-5 text-emerald-600 opacity-80" />
                            </div>

                            {/* Low Risk Point (PT-112) */}
                            <div className="absolute top-[75%] left-[25%] flex flex-col items-center">
                                <div className="absolute w-16 h-16 bg-emerald-500 rounded-full blur-xl opacity-30 -z-10"></div>
                                <Crosshair className="w-5 h-5 text-emerald-600 opacity-80" />
                            </div>

                        </div>

                        <div className="relative z-20 flex flex-col items-center opacity-50 mt-40">
                            <MapIcon className="w-24 h-24 text-slate-300" />
                            <div className="mt-4 bg-white border-2 border-slate-300 px-4 py-2 shadow-sm">
                                <span className="text-xs font-black text-slate-400 tracking-widest uppercase">
                                    Simulación de Capa Geográfica
                                </span>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}

// ==========================================
// 4B. FLUJO ADMIN: PANEL DE ESTADÍSTICAS (HU-9 NUEVO BASADO EN WIREFRAME)
// ==========================================
function AdminStatsFlow({ navigate, userRole }) {
    // Datos simulados para las métricas
    const metrics = { total: 1248, atendidas: 980, promedio: 48, alertas: 12 };
    const recentData = [
        { id: 'SIG-112', status: 'Pendiente', date: '14 May 2026', type: 'Escombros', zone: 'La Victoria' },
        { id: 'SIG-111', status: 'Atendido', date: '14 May 2026', type: 'Muebles', zone: 'San Blas' },
        { id: 'SIG-110', status: 'En camino', date: '13 May 2026', type: 'RAEE', zone: '20 de Julio' },
        { id: 'SIG-109', status: 'Pendiente', date: '13 May 2026', type: 'Muebles', zone: 'Juan Rey' },
        { id: 'SIG-108', status: 'Atendido', date: '12 May 2026', type: 'Escombros', zone: 'San Blas' }
    ];

    return (
        <div className="flex-1 flex bg-slate-50 animate-in fade-in">
            {/* Sidebar Admin Simulado (Mismo que el listado) */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex z-20">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="font-black text-lg tracking-wide uppercase">
                        {userRole === 'admin' ? 'Panel Administrador' : 'Panel Operador'}
                    </h2>
                    <p className="text-xs text-slate-400 tracking-wider">San Cristóbal</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {userRole === 'operador' && (
                        <button onClick={() => navigate('admin')} className="w-full text-slate-400 hover:bg-slate-800 hover:text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                            <ListTodo className="w-5 h-5" /> Solicitudes Activas
                        </button>
                    )}
                    {userRole === 'admin' && (
                        <>
                            <button onClick={() => navigate('admin-map')} className="w-full text-slate-400 hover:bg-slate-800 hover:text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider transition-colors">
                                <Flame className="w-5 h-5" /> Mapa de Calor
                            </button>
                            <button onClick={() => navigate('admin-stats')} className="w-full bg-emerald-800 text-white px-4 py-3 rounded font-bold flex items-center gap-3 text-sm tracking-wider">
                                <BarChart3 className="w-5 h-5" /> Estadísticas
                            </button>
                        </>
                    )}
                </nav>
                <button onClick={() => navigate('home')} className="p-4 text-slate-400 hover:text-white text-xs font-bold tracking-widest text-left border-t border-slate-800 uppercase transition-colors">
                    &larr; Volver al Portal
                </button>
            </aside>

            {/* Main Content Dashboard */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto">

                {/* Header Dashboard */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 max-w-7xl mx-auto gap-4">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Resumen de Operación</h2>
                        <p className="text-slate-500 font-medium mt-1">Monitorea el rendimiento del servicio.</p>
                    </div>
                    <button className="bg-slate-900 text-white px-6 py-2.5 rounded font-bold flex items-center gap-2 text-sm tracking-wider uppercase hover:bg-slate-800 transition-colors shadow-sm">
                        <Download className="w-4 h-4" /> Exportar CSV
                    </button>
                </div>

                <div className="max-w-7xl mx-auto space-y-6">

                    {/* Top 4 Metrics Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white border-2 border-slate-200 p-6 rounded shadow-sm hover:border-emerald-600 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Total Solicitudes</p>
                                <Layers className="w-5 h-5 text-emerald-700" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900">{metrics.total}</h3>
                            <p className="text-xs font-bold text-emerald-600 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12% vs mes anterior</p>
                        </div>

                        <div className="bg-white border-2 border-slate-200 p-6 rounded shadow-sm hover:border-emerald-600 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Efectividad</p>
                                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900">78.5%</h3>
                            <p className="text-xs font-bold text-slate-400 mt-2">{metrics.atendidas} completadas con éxito</p>
                        </div>

                        <div className="bg-white border-2 border-slate-200 p-6 rounded shadow-sm hover:border-emerald-600 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Tiempo Promedio</p>
                                <Clock className="w-5 h-5 text-emerald-700" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900">{metrics.promedio}<span className="text-lg text-slate-500 ml-1">hrs</span></h3>
                            <p className="text-xs font-bold text-emerald-600 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3 rotate-180" /> -4h vs mes anterior</p>
                        </div>

                        <div className="bg-white border-2 border-slate-200 p-6 rounded shadow-sm hover:border-amber-500 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Alertas JAC</p>
                                <AlertTriangle className="w-5 h-5 text-amber-500" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900">{metrics.alertas}</h3>
                            <p className="text-xs font-bold text-amber-600 mt-2">Puntos críticos activos</p>
                        </div>
                    </div>

                    {/* Middle Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* Main Bar Chart (2/3 width) - Styled via CSS to avoid external libs */}
                        <div className="bg-white border-2 border-slate-200 p-6 rounded shadow-sm lg:col-span-2">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Evolución de Solicitudes (Últimos 6 meses)</h3>

                            <div className="h-64 flex items-end justify-between gap-2 px-2 border-b-2 border-slate-100 pb-2">
                                {/* Barras simuladas */}
                                <div className="flex flex-col items-center flex-1 group">
                                    <div className="w-full flex justify-center h-full items-end relative">
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-900 text-white text-xs px-2 py-1 rounded font-bold pointer-events-none transition-opacity">140</div>
                                        <div className="w-8 sm:w-12 bg-slate-200 group-hover:bg-emerald-600 transition-colors" style={{ height: '40%' }}></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 mt-3 uppercase">Ene</span>
                                </div>
                                <div className="flex flex-col items-center flex-1 group">
                                    <div className="w-full flex justify-center h-full items-end relative">
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-900 text-white text-xs px-2 py-1 rounded font-bold pointer-events-none transition-opacity">185</div>
                                        <div className="w-8 sm:w-12 bg-slate-200 group-hover:bg-emerald-600 transition-colors" style={{ height: '55%' }}></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 mt-3 uppercase">Feb</span>
                                </div>
                                <div className="flex flex-col items-center flex-1 group">
                                    <div className="w-full flex justify-center h-full items-end relative">
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-900 text-white text-xs px-2 py-1 rounded font-bold pointer-events-none transition-opacity">210</div>
                                        <div className="w-8 sm:w-12 bg-slate-200 group-hover:bg-emerald-600 transition-colors" style={{ height: '65%' }}></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 mt-3 uppercase">Mar</span>
                                </div>
                                <div className="flex flex-col items-center flex-1 group">
                                    <div className="w-full flex justify-center h-full items-end relative">
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-900 text-white text-xs px-2 py-1 rounded font-bold pointer-events-none transition-opacity">170</div>
                                        <div className="w-8 sm:w-12 bg-slate-200 group-hover:bg-emerald-600 transition-colors" style={{ height: '48%' }}></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 mt-3 uppercase">Abr</span>
                                </div>
                                <div className="flex flex-col items-center flex-1 group">
                                    <div className="w-full flex justify-center h-full items-end relative">
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-900 text-white text-xs px-2 py-1 rounded font-bold pointer-events-none transition-opacity">280</div>
                                        <div className="w-8 sm:w-12 bg-emerald-700" style={{ height: '85%' }}></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-emerald-700 mt-3 uppercase">May</span>
                                </div>
                            </div>
                        </div>

                        {/* Donut Chart (1/3 width) - Native CSS implementation */}
                        <div className="bg-white border-2 border-slate-200 p-6 rounded shadow-sm flex flex-col">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Tipo de Residuos</h3>

                            <div className="flex-1 flex flex-col items-center justify-center">
                                {/* CSS Donut Chart */}
                                <div className="relative w-40 h-40 rounded-full flex items-center justify-center"
                                    style={{ background: 'conic-gradient(#0f766e 0% 50%, #f59e0b 50% 80%, #94a3b8 80% 100%)' }}>
                                    {/* Inner cutout */}
                                    <div className="absolute inset-5 bg-white rounded-full flex items-center justify-center flex-col">
                                        <span className="text-2xl font-black text-slate-900">100%</span>
                                    </div>
                                </div>

                                {/* Legend */}
                                <div className="mt-6 w-full space-y-2">
                                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                                        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-700 rounded-sm"></div> Muebles</div>
                                        <span className="text-slate-900">50%</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                                        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-500 rounded-sm"></div> Escombros</div>
                                        <span className="text-slate-900">30%</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                                        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-400 rounded-sm"></div> RAEE</div>
                                        <span className="text-slate-900">20%</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Table: Recent Transactions */}
                    <div className="bg-white shadow-sm border-2 border-slate-200 rounded overflow-hidden">
                        <div className="p-5 border-b-2 border-slate-200 bg-slate-50 flex justify-between items-center">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Últimas Solicitudes Atendidas</h3>
                            <button className="text-xs font-bold text-emerald-700 uppercase tracking-widest hover:underline">Ver Todo</button>
                        </div>
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-white border-b-2 border-slate-100 text-slate-400 text-xs">
                                <tr>
                                    <th className="p-4 font-bold uppercase tracking-wider">ID</th>
                                    <th className="p-4 font-bold uppercase tracking-wider">Fecha</th>
                                    <th className="p-4 font-bold uppercase tracking-wider">Tipo</th>
                                    <th className="p-4 font-bold uppercase tracking-wider">Zona</th>
                                    <th className="p-4 font-bold uppercase tracking-wider text-right">Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentData.map((row, index) => (
                                    <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                        <td className="p-4 font-black text-slate-900">{row.id}</td>
                                        <td className="p-4 font-medium text-slate-500">{row.date}</td>
                                        <td className="p-4 font-medium">{row.type}</td>
                                        <td className="p-4 font-medium">{row.zone}</td>
                                        <td className="p-4 text-right">
                                            <span className={`inline-block px-3 py-1 border-2 rounded text-[10px] font-black uppercase tracking-widest ${row.status === 'En camino' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                row.status === 'Atendido' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                    'bg-slate-50 text-slate-600 border-slate-200'
                                                }`}>
                                                {row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </div>
    );
}

// ==========================================
// 5. FLUJO CIUDADANO: CONSULTA (Referencia HU-2)
// ==========================================
function ConsultaMockFlow() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Base de datos simulada para mostrar resultados
    const mockDatabase = {
        'SIG-088': { id: 'SIG-088', status: 'En camino', date: '12 May 2026', address: 'Cra 4 # 11-20 Sur', type: 'Muebles viejos (Sofá)', receivedDate: '10 May 2026', operator: 'Carlos Ramírez', vehicle: 'Camión FNM-123' },
        '3109876543': { id: 'SIG-089', status: 'Atendido', date: '08 May 2026', address: 'Cll 27 Sur # 2-10', type: 'Escombros (3 bultos)', receivedDate: '05 May 2026', operator: 'Luis Gómez', vehicle: 'Volqueta XYZ-987' }
    };

    const handleSearch = (searchQuery) => {
        const term = searchQuery || query;
        if (!term) return;

        setIsLoading(true);
        setResult(null);

        // Simular tiempo de carga de red
        setTimeout(() => {
            if (mockDatabase[term]) {
                setResult(mockDatabase[term]);
            } else {
                // Fallback a un resultado genérico si no coincide exactamente
                setResult({ id: term, status: 'Pendiente', date: 'Por confirmar', address: 'Dirección registrada', type: 'Residuos voluminosos', receivedDate: 'Hoy', operator: 'Pendiente de asignación', vehicle: 'N/A' });
            }
            setIsLoading(false);
        }, 800);
    };

    return (
        <div className="flex-1 bg-slate-50 flex flex-col items-center pt-16 pb-16 px-4 animate-in fade-in duration-500">

            <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-4 text-center">
                Rastrea tu solicitud
            </h2>

            <p className="text-slate-600 text-lg mb-10 text-center max-w-2xl font-medium">
                Ingresa tu número de celular o código de seguimiento para conocer el estado de tu servicio.
            </p>

            {/* Barra de Búsqueda Principal */}
            <div className="w-full max-w-2xl bg-white flex flex-col sm:flex-row border-2 border-slate-200 rounded p-1.5 focus-within:border-emerald-700 transition-colors shadow-sm mb-6">
                <div className="flex-1 flex items-center px-4">
                    <Search className="w-6 h-6 text-slate-400 mr-3" />
                    <input
                        type="text"
                        placeholder="Ej: SIG-001 o 3001234567"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full py-4 outline-none text-slate-900 font-bold text-lg bg-transparent placeholder:text-slate-400 placeholder:font-medium"
                    />
                </div>
                <button
                    onClick={() => handleSearch()}
                    disabled={isLoading}
                    className="bg-emerald-800 hover:bg-slate-900 text-white font-black uppercase tracking-widest px-10 py-4 sm:py-0 rounded transition-colors mt-2 sm:mt-0 text-sm disabled:opacity-70 flex justify-center items-center"
                >
                    {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'Buscar'}
                </button>
            </div>

            {/* Historial (Últimas Búsquedas) */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider mr-2">Últimas búsquedas:</span>
                <button onClick={() => { setQuery('SIG-088'); handleSearch('SIG-088'); }} className="bg-white border-2 border-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-full cursor-pointer hover:border-emerald-700 hover:text-emerald-800 transition-colors">SIG-088</button>
                <button onClick={() => { setQuery('3109876543'); handleSearch('3109876543'); }} className="bg-white border-2 border-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-full cursor-pointer hover:border-emerald-700 hover:text-emerald-800 transition-colors">3109876543</button>
            </div>

            {/* RESULTADO DE LA BÚSQUEDA */}
            {result ? (
                <div className="w-full max-w-4xl bg-white border-2 border-slate-200 rounded-xl shadow-sm overflow-hidden animate-in slide-in-from-bottom-8 duration-500">

                    {/* Header del Resultado */}
                    <div className="bg-slate-900 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-3">
                            <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs">Código de Seguimiento:</span>
                            <span className="text-2xl font-black text-white tracking-widest">{result.id}</span>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${result.status === 'Atendido' ? 'bg-emerald-500 text-slate-900' :
                            result.status === 'En camino' ? 'bg-blue-500 text-white' :
                                'bg-amber-400 text-slate-900'
                            }`}>
                            {result.status}
                        </span>
                    </div>

                    <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

                        {/* Columna Izquierda: Línea de Tiempo (Rastreo) */}
                        <div>
                            <h3 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-tight border-b-2 border-slate-100 pb-3">Rastreo</h3>

                            <div className="relative pl-4 space-y-8">
                                {/* Línea conectora */}
                                <div className="absolute left-[1.65rem] top-2 bottom-6 w-0.5 bg-slate-200"></div>
                                <div className="absolute left-[1.65rem] top-2 w-0.5 bg-emerald-500 transition-all duration-1000"
                                    style={{ height: result.status === 'Atendido' ? '100%' : result.status === 'En camino' ? '50%' : '0%' }}></div>

                                {/* Paso 1: Pendiente */}
                                <div className="relative flex items-start gap-5">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 ${result.status ? 'bg-emerald-500 border-white text-white' : 'bg-slate-100 border-white text-slate-400'
                                        }`}>
                                        <Clock className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-slate-900 uppercase tracking-wider text-sm">Pendiente</h4>
                                        <p className="text-sm text-slate-600 font-medium mt-0.5">Solicitud recibida - {result.receivedDate}</p>
                                    </div>
                                </div>

                                {/* Paso 2: En camino */}
                                <div className="relative flex items-start gap-5">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 ${result.status === 'En camino' || result.status === 'Atendido' ? 'bg-emerald-500 border-white text-white' : 'bg-slate-100 border-white text-slate-300'
                                        }`}>
                                        <Truck className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className={`font-black uppercase tracking-wider text-sm ${result.status === 'En camino' || result.status === 'Atendido' ? 'text-slate-900' : 'text-slate-400'}`}>En camino</h4>
                                        <p className="text-sm text-slate-600 font-medium mt-0.5">Operador en ruta{result.status === 'En camino' && ' - Hoy'}</p>
                                    </div>
                                </div>

                                {/* Paso 3: Atendido */}
                                <div className="relative flex items-start gap-5">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 ${result.status === 'Atendido' ? 'bg-emerald-500 border-white text-white' : 'bg-slate-100 border-white text-slate-300'
                                        }`}>
                                        <CheckCircle className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className={`font-black uppercase tracking-wider text-sm ${result.status === 'Atendido' ? 'text-slate-900' : 'text-slate-400'}`}>Atendido</h4>
                                        <p className="text-sm text-slate-600 font-medium mt-0.5">Recolección exitosa{result.status === 'Atendido' && ` - ${result.date}`}</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Columna Derecha: Detalles */}
                        <div>
                            <h3 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-tight border-b-2 border-slate-100 pb-3">Detalles</h3>

                            <div className="bg-slate-50 border-2 border-slate-200 rounded-lg p-6 space-y-6">

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center flex-shrink-0">
                                        <CalendarCheck className="w-5 h-5 text-emerald-700" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Fecha Programada</p>
                                        <p className="font-black text-slate-900">{result.date}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-emerald-700" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Dirección</p>
                                        <p className="font-black text-slate-900">{result.address}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Package className="w-5 h-5 text-emerald-700" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Residuos</p>
                                        <p className="font-black text-slate-900">{result.type}</p>
                                    </div>
                                </div>

                            </div>

                            {/* Nueva Sección: Operador Asignado */}
                            {result.operator && (
                                <div className="mt-8 animate-in fade-in slide-in-from-bottom-4">
                                    <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight border-b-2 border-slate-100 pb-3">Operador Asignado</h3>
                                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-5 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white border-2 border-emerald-200 rounded-full flex items-center justify-center flex-shrink-0">
                                            <User className="w-6 h-6 text-emerald-700" />
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 uppercase tracking-tight">{result.operator}</p>
                                            <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest">{result.vehicle}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>

                    </div>
                </div>
            ) : (
                /* Ilustración Mockup Inicial (Se oculta al buscar) */
                <div className="mt-8 relative flex justify-center items-center w-full max-w-md pointer-events-none select-none opacity-50">
                    {/* Gráfico del Celular */}
                    <div className="relative z-10 bg-white border-[6px] border-slate-300 rounded-[2.5rem] w-64 h-[22rem] flex flex-col items-center py-8 px-5 overflow-hidden">
                        <div className="w-20 h-2 bg-slate-200 rounded-full mb-8 absolute top-4"></div>
                        <div className="w-full mt-6 flex flex-col gap-4">
                            <div className="w-full bg-slate-100 rounded-2xl p-4 flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-200 rounded-full flex-shrink-0"></div>
                                <div className="flex-1">
                                    <div className="w-full h-3 bg-slate-200 rounded mb-2"></div>
                                    <div className="w-2/3 h-2 bg-slate-200 rounded"></div>
                                </div>
                            </div>
                            <div className="w-full bg-slate-50 rounded-2xl p-4 flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-full flex-shrink-0"></div>
                                <div className="flex-1">
                                    <div className="w-full h-3 bg-slate-100 rounded mb-2"></div>
                                    <div className="w-1/2 h-2 bg-slate-100 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

// ==========================================
// 6. FLUJO CIUDADANO: ORIENTACIÓN (HU-7)
// ==========================================
function OrientacionFlow({ navigate }) {
    return (
        <div className="flex-1 animate-in fade-in duration-500 bg-slate-50 flex flex-col pb-20">

            {/* Header Section */}
            <section className="pt-16 pb-12 px-4 md:px-8 max-w-5xl mx-auto w-full text-center">
                <p className="text-emerald-700 font-bold uppercase tracking-widest text-xs mb-4">
                    Orientación Ciudadana
                </p>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight mb-6 uppercase">
                    Guía de disposición correcta
                </h2>
                <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">
                    Evita sanciones y mantén limpio a San Cristóbal. Conoce qué recogemos, cómo prepararlo y resuelve todas tus dudas antes de agendar tu servicio gratuito.
                </p>
                <div className="w-24 h-2 bg-slate-900 mt-8 mx-auto"></div>
            </section>

            {/* Tipos de Residuos Section */}
            <section className="w-full px-4 md:px-8 mb-20">
                <div className="max-w-5xl mx-auto">
                    <h3 className="text-2xl font-black text-slate-900 mb-8 uppercase tracking-tight text-center">¿Qué residuos recogemos?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white border-2 border-slate-200 p-8 text-center flex flex-col items-center hover:border-emerald-600 transition-colors rounded">
                            <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mb-6">
                                <Package className="w-8 h-8" />
                            </div>
                            <h4 className="font-black text-lg text-slate-900 uppercase tracking-tight mb-2">Muebles y Enseres</h4>
                            <p className="text-sm text-slate-600">Sofás, sillas, mesas, armarios, colchones, camas y maderas en general.</p>
                        </div>
                        <div className="bg-white border-2 border-slate-200 p-8 text-center flex flex-col items-center hover:border-emerald-600 transition-colors rounded">
                            <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mb-6">
                                <Hammer className="w-8 h-8" />
                            </div>
                            <h4 className="font-black text-lg text-slate-900 uppercase tracking-tight mb-2">Escombros</h4>
                            <p className="text-sm text-slate-600">Residuos de construcción y demolición domiciliaria. Límite de 1 m³ (aprox. 15 lonas).</p>
                        </div>
                        <div className="bg-white border-2 border-slate-200 p-8 text-center flex flex-col items-center hover:border-emerald-600 transition-colors rounded">
                            <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mb-6">
                                <Monitor className="w-8 h-8" />
                            </div>
                            <h4 className="font-black text-lg text-slate-900 uppercase tracking-tight mb-2">Aparatos Eléctricos</h4>
                            <p className="text-sm text-slate-600">Televisores, neveras, lavadoras, computadores y otros electrodomésticos (RAEE).</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Guía Paso a Paso (Vertical Layout) */}
            <section className="w-full px-4 md:px-8 mb-20 bg-white border-y border-slate-300 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-center gap-4 mb-10">
                        <BookOpen className="w-8 h-8 text-emerald-700" />
                        <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Guía Paso a Paso</h3>
                    </div>

                    <div className="space-y-6">
                        {/* Step 1 */}
                        <div className="flex flex-col md:flex-row bg-slate-50 border border-slate-200 p-6 md:p-8 hover:border-emerald-700 transition-colors group items-start md:items-center gap-6 rounded">
                            <div className="text-5xl md:text-6xl font-black text-slate-300 group-hover:text-emerald-200 transition-colors">01</div>
                            <div className="p-4 bg-white rounded-full shadow-sm">
                                <Package className="w-8 h-8 text-emerald-700" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Identifica tus residuos</h4>
                                <p className="text-slate-600 font-medium">Asegúrate de que tus elementos correspondan a los tipos de residuos permitidos y no excedan el volumen máximo.</p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col md:flex-row bg-slate-50 border border-slate-200 p-6 md:p-8 hover:border-emerald-700 transition-colors group items-start md:items-center gap-6 rounded">
                            <div className="text-5xl md:text-6xl font-black text-slate-300 group-hover:text-emerald-200 transition-colors">02</div>
                            <div className="p-4 bg-white rounded-full shadow-sm">
                                <CalendarCheck className="w-8 h-8 text-emerald-700" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Agenda la recolección</h4>
                                <p className="text-slate-600 font-medium">Ingresa a nuestro portal, diligencia el formulario con tu dirección exacta y programa la fecha estimada del servicio.</p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col md:flex-row bg-slate-50 border border-slate-200 p-6 md:p-8 hover:border-emerald-700 transition-colors group items-start md:items-center gap-6 rounded">
                            <div className="text-5xl md:text-6xl font-black text-slate-300 group-hover:text-emerald-200 transition-colors">03</div>
                            <div className="p-4 bg-white rounded-full shadow-sm">
                                <MapPin className="w-8 h-8 text-emerald-700" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Prepara la entrega</h4>
                                <p className="text-slate-600 font-medium">Ubica tus residuos en la entrada de tu predio (sin obstruir la vía) únicamente en la fecha y horario asignados.</p>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col md:flex-row bg-slate-50 border border-slate-200 p-6 md:p-8 hover:border-emerald-700 transition-colors group items-start md:items-center gap-6 rounded">
                            <div className="text-5xl md:text-6xl font-black text-slate-300 group-hover:text-emerald-200 transition-colors">04</div>
                            <div className="p-4 bg-white rounded-full shadow-sm">
                                <ShieldCheck className="w-8 h-8 text-emerald-700" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Confirma el servicio</h4>
                                <p className="text-slate-600 font-medium">El operador autorizado pasará a recogerlos. Podrás rastrear el progreso con tu código y recibir la confirmación.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Preguntas Frecuentes Section */}
            <section className="w-full px-4 md:px-8 mb-12">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <HelpCircle className="w-6 h-6 text-emerald-700" />
                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight text-center">Preguntas Frecuentes</h3>
                    </div>

                    <div className="space-y-4">
                        <details className="bg-white border-2 border-slate-200 p-6 group cursor-pointer rounded hover:border-emerald-500 transition-colors">
                            <summary className="font-bold text-slate-900 uppercase tracking-wide list-none [&::-webkit-details-marker]:hidden flex justify-between items-center outline-none">
                                ¿El servicio tiene algún costo?
                                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="mt-4 pt-4 border-t border-slate-100 text-slate-600">
                                No. El agendamiento y la recolección de residuos voluminosos dentro de los límites establecidos (hasta 15 lonas de escombros) es un servicio totalmente <strong>gratuito</strong> para la comunidad de San Cristóbal.
                            </div>
                        </details>

                        <details className="bg-white border-2 border-slate-200 p-6 group cursor-pointer rounded hover:border-emerald-500 transition-colors">
                            <summary className="font-bold text-slate-900 uppercase tracking-wide list-none [&::-webkit-details-marker]:hidden flex justify-between items-center outline-none">
                                ¿Puedo entregar mi basura ordinaria (restos de comida)?
                                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="mt-4 pt-4 border-t border-slate-100 text-slate-600">
                                No. Este servicio es exclusivamente para residuos de gran tamaño (voluminosos), escombros y electrónicos. La basura ordinaria y el reciclaje deben entregarse en los horarios habituales del camión compactador.
                            </div>
                        </details>

                        <details className="bg-white border-2 border-slate-200 p-6 group cursor-pointer rounded hover:border-emerald-500 transition-colors">
                            <summary className="font-bold text-slate-900 uppercase tracking-wide list-none [&::-webkit-details-marker]:hidden flex justify-between items-center outline-none">
                                ¿Qué pasa si mis escombros superan las 15 lonas?
                                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="mt-4 pt-4 border-t border-slate-100 text-slate-600">
                                Si el volumen supera el 1 m³ (aproximadamente 15 lonas), se considera un servicio especial de gran generador y podría estar sujeto a un cobro adicional directo por parte del operador de aseo, fuera de este portal.
                            </div>
                        </details>
                    </div>
                </div>
            </section>

        </div>
    );
}