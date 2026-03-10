import { useNavigate, Link } from 'react-router-dom';

export default function SignupPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-shark-blue flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-shark-blue to-shark-blue-dark">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="bubble w-20 h-20 top-40 left-1/4"></div>
                <div className="bubble w-12 h-12 top-20 right-1/4 delay-700"></div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl relative z-10 text-center">
                <img src="/logo.png" alt="Sharky Logo" className="w-20 h-20 object-contain mx-auto mb-6" />
                <h2 className="text-3xl font-black text-shark-blue-dark mb-2 italic serif">Únete al Arrecife</h2>
                <p className="text-slate-500 mb-8 font-medium">Crea tu cuenta para el bienestar de tu bebé.</p>

                <div className="space-y-4 text-left">
                    <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Tu Nombre</label>
                        <input type="text" placeholder="Ej: María García" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-shark-blue outline-none transition-all font-bold" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Email</label>
                        <input type="email" placeholder="mama@ejemplo.com" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-shark-blue outline-none transition-all font-bold" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Contraseña</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-shark-blue outline-none transition-all font-bold" />
                    </div>
                </div>

                <button onClick={() => navigate('/onboarding')} className="w-full mt-10 btn-shark-primary py-4 text-lg">EMPEZAR AHORA 🌊</button>

                <p className="mt-8 text-sm text-slate-400 font-medium">
                    ¿Ya eres parte de la manada? <Link to="/login" className="text-shark-blue font-black underline italic">Inicia sesión</Link>
                </p>
            </div>
        </div>
    );
}
