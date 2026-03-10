import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';
import { ArrowRight, ShieldAlert, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ALLERGEN_OPTIONS = [
    { id: 'Leche', name: 'Proteína de leche' },
    { id: 'Huevo', name: 'Huevo' },
    { id: 'Gluten', name: 'Gluten' },
    { id: 'Frutos secos', name: 'Frutos secos' },
    { id: 'Pescado', name: 'Pescado' }
];

export default function OnboardingShark() {
    const { updateBaby } = useApp();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [age, setAge] = useState('6');
    const [allergies, setAllergies] = useState<string[]>([]);

    const toggleAllergy = (id: string) => {
        setAllergies(prev =>
            prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
        );
    };

    const handleFinish = () => {
        updateBaby({ name, age, allergies, onboardingComplete: true });
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-shark-blue flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-shark-blue to-shark-blue-dark">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="bubble w-20 h-20 top-20 left-20"></div>
                <div className="bubble w-12 h-12 bottom-20 right-40 delay-1000"></div>
                <div className="bubble w-32 h-32 top-1/2 right-20 delay-500"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[2.5rem] p-8 md:p-12 w-full max-w-lg shadow-2xl relative z-10"
            >
                <div className="flex justify-between items-center mb-10">
                    <div className="flex gap-2">
                        {[1, 2, 3].map(s => (
                            <div key={s} className={`h-1.5 rounded-full transition-all duration-300 ${s <= step ? 'w-8 bg-shark-blue' : 'w-4 bg-slate-100'}`}></div>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <img src="/logo.png" alt="Sharky Logo" className="w-16 h-16 object-contain mb-6" />
                            <h2 className="text-3xl font-black text-shark-blue-dark mb-4 leading-none italic">¡Hola!</h2>
                            <p className="text-slate-500 mb-8">Dinos el nombre de tu pequeñito tiburón para personalizar su experiencia.</p>

                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Nombre del Bebé</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ej: Lucas..."
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-shark-blue focus:ring-0 outline-none transition-all placeholder:text-slate-300 text-lg font-bold text-shark-blue-dark"
                            />

                            <button
                                onClick={() => setStep(2)}
                                disabled={!name}
                                className="w-full mt-8 btn-shark-primary py-4 text-lg disabled:opacity-50 disabled:scale-100"
                            >
                                CONTINUAR <ArrowRight className="w-5 h-5" />
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="w-16 h-16 bg-shark-blue-light rounded-2xl flex items-center justify-center shadow-sm mb-6 text-3xl">🎂</div>
                            <h2 className="text-3xl font-black text-shark-blue-dark mb-4 italic">¿Qué edad tiene {name}?</h2>
                            <p className="text-slate-500 mb-8">Esto nos ayuda a ajustar las texturas y guías de seguridad.</p>

                            <div className="grid grid-cols-3 gap-4 mb-8">
                                {['6', '9', '12'].map(v => (
                                    <button
                                        key={v}
                                        onClick={() => setAge(v)}
                                        className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${age === v ? 'border-shark-blue bg-shark-blue-light/30 text-shark-blue-dark' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                                    >
                                        <span className="text-3xl font-black">{v}</span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Meses</span>
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => setStep(1)} className="flex-1 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-400 hover:bg-slate-50">ATRAS</button>
                                <button onClick={() => setStep(3)} className="btn-shark-primary flex-[2] py-4 text-lg">CONTINUAR</button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center shadow-sm mb-6 text-3xl">⚠️</div>
                            <h2 className="text-3xl font-black text-shark-blue-dark mb-4 italic">¿Alguna Alergia?</h2>
                            <p className="text-slate-500 mb-6">Ocultaremos automáticamente las recetas que contengan estos ingredientes.</p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {ALLERGEN_OPTIONS.map(opt => (
                                    <button
                                        key={opt.id}
                                        onClick={() => toggleAllergy(opt.id)}
                                        className={`px-4 py-3 rounded-2xl border-2 transition-all flex items-center gap-2 ${allergies.includes(opt.id) ? 'border-red-500 bg-red-50 text-red-700' : 'border-slate-100 bg-slate-50 text-slate-500'}`}
                                    >
                                        {allergies.includes(opt.id) ? <ShieldAlert className="w-4 h-4" /> : <div className="w-4 h-4 rounded-full border border-slate-300"></div>}
                                        <span className="text-sm font-bold">{opt.name}</span>
                                    </button>
                                ))}
                                {allergies.length === 0 && (
                                    <div className="w-full text-center py-4 bg-green-50 text-green-600 rounded-2xl border border-green-100 flex items-center justify-center gap-2 text-sm font-medium">
                                        <Check className="w-4 h-4" /> Sin alergias marcadas
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={handleFinish}
                                className="w-full btn-shark-primary py-4 text-xl shadow-[0_10px_30px_rgba(14,165,233,0.3)]"
                            >
                                ¡LISTO, VAMOS! 🚀
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
