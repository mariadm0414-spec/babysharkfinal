import React, { useState } from 'react';
import { useApp } from '../store';
import { safeCuts, bedtimeStories, dailyPlans, healthRecommendations } from '../data/babySharkData';
import type { Recipe } from '../data/babySharkData';
import {
    Coffee, Sun, Cookie, Sunset,
    ArrowRight, Moon, Heart,
    ShieldCheck, Volume2,
    ChevronLeft, ChevronRight, RotateCcw, X, Sparkles,
    Stethoscope, Thermometer, ShieldAlert, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TimeCapsule from './TimeCapsule';

export default function DashboardShark() {
    const { state, resetApp } = useApp();
    const { baby } = state;
    const [activeTab, setActiveTab] = useState<'comidas' | 'cortes' | 'cuentos' | 'capsula'>('comidas');
    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [storyIndex, setStoryIndex] = useState(0);
    const [isNightMode, setIsNightMode] = useState(false);
    const [selectedDay, setSelectedDay] = useState(1);
    const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);

    const currentPlan = dailyPlans.find(p => p.day === selectedDay) || dailyPlans[0];

    const filterByAllergy = (recipes: Recipe[]) =>
        recipes.filter(recipe => !recipe.allergens.some(a => baby.allergies.includes(a)));

    const currentStory = bedtimeStories[storyIndex];

    const RecipeCard = ({ recipe }: { recipe: Recipe }) => (
        <motion.div
            whileHover={{ y: -5 }}
            className="flex-shrink-0 w-72 bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-shark-blue/20 transition-all group"
        >
            <div className="w-16 h-16 bg-shark-blue-light rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-inner group-hover:scale-110 transition-transform">
                {recipe.emoji}
            </div>
            <div className="flex justify-between items-start mb-2">
                <h4 className="font-extrabold text-slate-800 text-lg leading-tight">{recipe.title}</h4>
                <span className="text-[10px] bg-slate-50 px-2 py-1 rounded-full font-bold text-slate-400">{recipe.prepTime}</span>
            </div>
            <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed">{recipe.description}</p>
            <button
                onClick={() => setSelectedRecipe(recipe)}
                className="w-full py-3 bg-slate-50 rounded-xl text-shark-blue font-bold text-sm hover:bg-shark-blue hover:text-white transition-all flex items-center justify-center gap-2"
            >
                Ver preparación <ArrowRight size={16} />
            </button>
        </motion.div>
    );

    const MealSection = ({ title, icon, recipes }: { title: string, icon: React.ReactNode, recipes: Recipe[] }) => {
        const filtered = filterByAllergy(recipes);
        if (filtered.length === 0) return null;

        return (
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-6 px-2">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-shark-blue shadow-sm border border-slate-100">
                        {icon}
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">{title}</h3>
                </div>
                <div className="flex overflow-x-auto gap-6 pb-6 px-2 no-scrollbar">
                    {filtered.map(r => <RecipeCard key={r.id} recipe={r} />)}
                </div>
            </div>
        );
    };

    return (
        <div className={`min-h-screen transition-colors duration-700 ${isNightMode ? 'bg-[#020617] text-white' : 'bg-slate-50 text-slate-900'}`}>

            {/* Floating Security Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setActiveTab('cortes'); setIsNightMode(false); }}
                className="fixed bottom-24 right-6 z-50 bg-yellow-400 text-slate-900 px-6 py-4 rounded-full font-extrabold shadow-2xl flex items-center gap-2 border-4 border-white"
            >
                <ShieldCheck size={20} /> Guía de Seguridad
            </motion.button>

            {/* Navbar */}
            <header className={`fixed top-0 w-full z-40 h-20 flex items-center px-6 justify-between transition-colors duration-700 ${isNightMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-100'} backdrop-blur-md border-b`}>
                <div className="flex items-center gap-3">
                    <img src="/logo.png" alt="Sharky Logo" className="w-12 h-12 object-contain" />
                    <div>
                        <span className={`block font-extrabold text-xl leading-none ${isNightMode ? 'text-blue-200' : 'text-shark-blue-dark'}`}>SharkyApp</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{baby.name} • {baby.age} meses</span>
                    </div>
                </div>

                <div className="flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50">
                    <button
                        onClick={() => { setActiveTab('comidas'); setIsNightMode(false); }}
                        className={`px-4 py-2 rounded-xl transition-all font-bold text-sm flex items-center gap-2 ${activeTab === 'comidas' ? 'bg-white shadow-md text-shark-blue' : 'text-slate-400'}`}
                    >
                        <Heart size={18} /> <span className="hidden md:inline">Menú</span>
                    </button>
                    <button
                        onClick={() => { setActiveTab('cuentos'); setIsNightMode(true); }}
                        className={`px-4 py-2 rounded-xl transition-all font-bold text-sm flex items-center gap-2 ${activeTab === 'cuentos' ? 'bg-slate-800 text-yellow-400 shadow-xl' : 'text-slate-400'}`}
                    >
                        <Moon size={18} /> <span className="hidden md:inline">Cuentos</span>
                    </button>
                    <button
                        onClick={() => { setActiveTab('capsula'); setIsNightMode(false); }}
                        className={`px-4 py-2 rounded-xl transition-all font-bold text-sm flex items-center gap-2 ${activeTab === 'capsula' ? 'bg-white shadow-md text-shark-blue' : 'text-slate-400'}`}
                    >
                        <Sparkles size={18} /> <span className="hidden md:inline">Cápsula</span>
                    </button>
                </div>

                <button onClick={resetApp} className={`p-3 rounded-2xl border transition-colors ${isNightMode ? 'border-slate-800 text-slate-500 hover:bg-slate-800' : 'border-slate-100 text-slate-400 hover:bg-slate-100'}`}>
                    <RotateCcw size={20} />
                </button>
            </header>

            <main className="pt-28 pb-32 px-6 max-w-6xl mx-auto">
                <AnimatePresence mode="wait">
                    {activeTab === 'comidas' && (
                        <motion.div
                            key="comidas"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="mb-12">
                                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">¡A comer, {baby.name}! 🦈</h1>
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="bg-shark-blue-light text-shark-blue px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">Fase: {baby.age} meses</span>
                                    {baby.allergies.length > 0 && (
                                        <span className="bg-red-50 text-red-500 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-red-100 flex items-center gap-2">
                                            <ShieldCheck size={14} /> Filtro: Sin {baby.allergies.join(', ')}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Day Selector */}
                            <div className="mb-10 overflow-x-auto no-scrollbar pb-4 flex gap-3 px-2">
                                {dailyPlans.map(plan => (
                                    <button
                                        key={plan.day}
                                        onClick={() => setSelectedDay(plan.day)}
                                        className={`flex-shrink-0 px-6 py-4 rounded-[1.5rem] font-bold transition-all border-2 ${selectedDay === plan.day ? 'bg-shark-blue border-shark-blue text-white shadow-lg shadow-blue-500/30' : 'bg-white border-slate-100 text-slate-400 hover:border-shark-blue/20'}`}
                                    >
                                        Día {plan.day < 10 ? `0${plan.day}` : plan.day}
                                    </button>
                                ))}
                            </div>

                            <div className="grid gap-4 mb-12">
                                <div className="bg-shark-blue-light/30 border border-shark-blue/10 p-6 rounded-[2rem] flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-shark-blue shadow-sm">
                                        <Heart fill="currentColor" />
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-shark-blue-dark">Recomendación del Día {selectedDay}</h3>
                                        <p className="text-sm text-slate-500 font-medium">Hoy nos enfocaremos en introducir texturas suaves para fortalecer su mandíbula y paladar.</p>
                                    </div>
                                </div>
                            </div>

                            <MealSection title="Desayuno" icon={<Coffee size={24} />} recipes={currentPlan.meals.desayuno} />
                            <MealSection title="Almuerzo" icon={<Sun size={24} />} recipes={currentPlan.meals.almuerzo} />
                            <MealSection title="Merienda" icon={<Cookie size={24} />} recipes={currentPlan.meals.merienda} />
                            <MealSection title="Cena" icon={<Sunset size={24} />} recipes={currentPlan.meals.cena} />

                            {/* Health Tracker Section */}
                            <div className="mt-20 pt-12 border-t border-slate-100">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center shadow-sm">
                                        <Stethoscope size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">Registro de Salud</h3>
                                        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">¿Cómo se siente tu bebé hoy?</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                    <button
                                        onClick={() => setSelectedSymptom(selectedSymptom === 'daño_estomago' ? null : 'daño_estomago')}
                                        className={`p-6 rounded-[2rem] border-2 transition-all text-left ${selectedSymptom === 'daño_estomago' ? 'border-red-500 bg-red-50 shadow-xl scale-[1.02]' : 'bg-white border-slate-100 hover:border-red-200'}`}
                                    >
                                        <AlertCircle className="mb-4 text-red-500" />
                                        <span className="block font-black text-slate-800">Daño de Estómago</span>
                                        <span className="text-xs text-slate-400 font-medium">Diarrea o estreñimiento</span>
                                    </button>
                                    <button
                                        onClick={() => setSelectedSymptom(selectedSymptom === 'alergia' ? null : 'alergia')}
                                        className={`p-6 rounded-[2rem] border-2 transition-all text-left ${selectedSymptom === 'alergia' ? 'border-orange-500 bg-orange-50 shadow-xl scale-[1.02]' : 'bg-white border-slate-100 hover:border-orange-200'}`}
                                    >
                                        <ShieldAlert className="mb-4 text-orange-500" />
                                        <span className="block font-black text-slate-800">Alergias</span>
                                        <span className="text-xs text-slate-400 font-medium">Sarpullido o hinchazón</span>
                                    </button>
                                    <button
                                        onClick={() => setSelectedSymptom(selectedSymptom === 'dientes' ? null : 'dientes')}
                                        className={`p-6 rounded-[2rem] border-2 transition-all text-left ${selectedSymptom === 'dientes' ? 'border-blue-500 bg-blue-50 shadow-xl scale-[1.02]' : 'bg-white border-slate-100 hover:border-blue-200'}`}
                                    >
                                        <Thermometer className="mb-4 text-blue-500" />
                                        <span className="block font-black text-slate-800">Dientes / Fiebre</span>
                                        <span className="text-xs text-slate-400 font-medium">Encías inflamadas</span>
                                    </button>
                                </div>

                                <AnimatePresence>
                                    {selectedSymptom && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 20 }}
                                            className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                                                <Stethoscope size={100} />
                                            </div>
                                            <div className="relative z-10">
                                                <h4 className="text-2xl font-black mb-4 italic text-yellow-400">{healthRecommendations[selectedSymptom].title}</h4>
                                                <p className="text-slate-300 mb-8 leading-relaxed font-medium max-w-2xl">{healthRecommendations[selectedSymptom].advice}</p>

                                                <div className="grid md:grid-cols-2 gap-8">
                                                    <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
                                                        <span className="block text-[10px] font-black uppercase tracking-widest text-green-400 mb-4">Recomendado ✅</span>
                                                        <ul className="space-y-2">
                                                            {healthRecommendations[selectedSymptom].allow.map(item => (
                                                                <li key={item} className="text-sm font-bold flex items-center gap-2">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" /> {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
                                                        <span className="block text-[10px] font-black uppercase tracking-widest text-red-400 mb-4">Evitar temporalmente ❌</span>
                                                        <ul className="space-y-2">
                                                            {healthRecommendations[selectedSymptom].avoid.map(item => (
                                                                <li key={item} className="text-sm font-bold flex items-center gap-2 opacity-60">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-red-400" /> {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'cortes' && (
                        <motion.div
                            key="cortes"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                        >
                            <div className="mb-12">
                                <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Guía de Cortes Seguros (BLW)</h2>
                                <p className="text-slate-500 text-lg max-w-2xl font-medium">La seguridad es lo primero. Aquí tienes cómo preparar los alimentos según la edad de tu tiburoncito.</p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8">
                                {safeCuts.map((cut, i) => (
                                    <div key={i} className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl group">
                                        <div className="relative h-64">
                                            <img src={cut.img} alt={cut.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                                                Nivel {i + 1}
                                            </div>
                                        </div>
                                        <div className="p-8">
                                            <h3 className="text-2xl font-extrabold text-slate-800 mb-3">{cut.title}</h3>
                                            <p className="text-slate-500 text-sm leading-relaxed font-medium">{cut.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'cuentos' && (
                        <motion.div
                            key="cuentos"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            className="max-w-3xl mx-auto"
                        >
                            <div className="text-center mb-12">
                                <div className="w-24 h-24 bg-indigo-900/30 rounded-full flex items-center justify-center text-6xl mx-auto mb-8 shadow-[0_0_60px_rgba(79,70,229,0.3)] animate-pulse">🌙</div>
                                <h1 className="text-5xl font-extrabold text-blue-100 mb-4">Cuentos de Luna</h1>
                                <p className="text-slate-400 font-bold tracking-[0.2em] text-xs uppercase underline underline-offset-8 decoration-indigo-500/50">Noche {currentStory.day} de 365</p>
                            </div>

                            <div className="bg-slate-900/50 p-10 md:p-16 rounded-[3rem] border border-slate-800/50 shadow-2xl relative overflow-hidden backdrop-blur-sm">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
                                <h2 className="text-3xl font-extrabold mb-10 text-yellow-100 leading-tight">{currentStory.title}</h2>
                                <p className="text-2xl text-slate-300 font-medium leading-[1.6] italic">
                                    "{currentStory.content}"
                                </p>
                            </div>

                            <div className="mt-12 flex flex-col items-center gap-10">
                                <div className="flex items-center gap-10">
                                    <button
                                        onClick={() => setStoryIndex(i => Math.max(0, i - 1))}
                                        className="w-16 h-16 rounded-3xl border border-slate-800 flex items-center justify-center text-slate-500 hover:bg-slate-800 hover:text-white transition-all shadow-lg active:scale-95"
                                    >
                                        <ChevronLeft size={32} />
                                    </button>
                                    <button
                                        onClick={() => setStoryIndex(i => Math.min(bedtimeStories.length - 1, i + 1))}
                                        className="w-20 h-20 rounded-[2rem] bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-500 transition-all shadow-[0_20px_40px_rgba(79,70,229,0.4)] active:scale-90"
                                    >
                                        <ChevronRight size={40} />
                                    </button>
                                </div>

                                <div className="flex gap-4">
                                    <button className="flex items-center gap-3 bg-slate-800/80 px-8 py-5 rounded-3xl text-slate-300 font-extrabold transition-all hover:bg-slate-700 active:scale-95 border border-slate-700">
                                        <Volume2 size={24} /> Ruido Blanco
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                    {activeTab === 'capsula' && (
                        <motion.div
                            key="capsula"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <TimeCapsule showHeader={false} hideInvitation={true} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {/* Recipe Steps Modal */}
            <AnimatePresence>
                {selectedRecipe && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedRecipe(null)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
                        ></motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl overflow-y-auto max-h-full no-scrollbar"
                        >
                            <button
                                onClick={() => setSelectedRecipe(null)}
                                className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-red-50 hover:text-red-500 transition-all z-10"
                            >
                                <X size={24} />
                            </button>

                            <div className="p-8 md:p-12">
                                <div className="w-20 h-20 bg-shark-blue-light rounded-3xl flex items-center justify-center text-5xl mb-8 shadow-inner">
                                    {selectedRecipe.emoji}
                                </div>
                                <h2 className="text-4xl font-extrabold text-slate-800 mb-2 leading-none">{selectedRecipe.title}</h2>
                                <p className="text-lg text-slate-500 mb-10 font-medium">{selectedRecipe.description}</p>

                                <div className="space-y-10">
                                    <section>
                                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                            <div className="w-1 h-3 bg-shark-blue rounded-full"></div> Ingredientes
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedRecipe.ingredients.map((ing, i) => (
                                                <span key={i} className="px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-700 font-bold text-sm">
                                                    {ing}
                                                </span>
                                            ))}
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                            <div className="w-1 h-3 bg-shark-blue rounded-full"></div> Preparación Paso a Paso
                                        </h3>
                                        <div className="space-y-4">
                                            {selectedRecipe.steps.map((step, i) => (
                                                <div key={i} className="flex gap-6 p-6 bg-slate-50/50 rounded-3xl border border-slate-50">
                                                    <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center font-black text-shark-blue shrink-0 shadow-sm">
                                                        {i + 1}
                                                    </div>
                                                    <p className="text-slate-600 font-medium leading-relaxed mt-1">{step}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </div>

                                <button
                                    onClick={() => setSelectedRecipe(null)}
                                    className="w-full mt-12 py-5 bg-shark-blue text-white rounded-3xl font-extrabold text-lg shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-95 transition-all"
                                >
                                    ¡ENTENDIDO, A COCINAR! 👨‍🍳
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    );
}
