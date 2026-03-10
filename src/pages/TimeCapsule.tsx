import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Save, Calendar, Heart, Lock, ArrowLeft, Trash2,
    ChevronRight, Sparkles, Plus, History, Camera, Pen
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';

interface Letter {
    id: string;
    date: string;
    babyAge: string;
    title: string;
    content: string;
    photo?: string;
}

export default function TimeCapsule({ showHeader = true, hideInvitation = false }: { showHeader?: boolean, hideInvitation?: boolean }) {
    const navigate = useNavigate();
    const { state } = useApp();
    const { baby } = state;

    const [showInvitation, setShowInvitation] = useState(!hideInvitation);
    const [letters, setLetters] = useState<Letter[]>([]);
    const [isWriting, setIsWriting] = useState(false);
    const [viewingLetter, setViewingLetter] = useState<Letter | null>(null);

    // New letter form
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [photo, setPhoto] = useState<string | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem('sharky_letters');
        if (saved) setLetters(JSON.parse(saved));
    }, []);

    const saveLetters = (newLetters: Letter[]) => {
        setLetters(newLetters);
        localStorage.setItem('sharky_letters', JSON.stringify(newLetters));
    };

    const calculateBabyAge = () => {
        if (!baby.birthDate) {
            return baby.age ? `${baby.age} meses` : "Recién nacido";
        }

        try {
            const birth = new Date(baby.birthDate);
            if (isNaN(birth.getTime())) return baby.age ? `${baby.age} meses` : "Recién nacido";

            const now = new Date();
            const diffTime = Math.abs(now.getTime() - birth.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            const months = Math.floor(diffDays / 30.43); // Average month length
            const years = Math.floor(months / 12);

            if (years > 0) return `${years} años y ${months % 12} meses`;
            if (months === 0) return `${diffDays} días`;
            return `${months} meses`;
        } catch (e) {
            return baby.age ? `${baby.age} meses` : "Recién nacido";
        }
    };

    const handleSave = () => {
        if (!title.trim() || !content.trim()) return;

        const newLetter: Letter = {
            id: Date.now().toString(),
            date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
            babyAge: calculateBabyAge(),
            title,
            content,
            photo: photo || undefined
        };

        saveLetters([newLetter, ...letters]);
        setIsWriting(false);
        setTitle('');
        setContent('');
        setPhoto(null);
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhoto(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const deleteLetter = (id: string) => {
        if (confirm('¿Estás segura de que quieres borrar este recuerdo para siempre?')) {
            const newLetters = letters.filter(l => l.id !== id);
            saveLetters(newLetters);
            setViewingLetter(null);
        }
    };

    if (showInvitation) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 relative overflow-hidden font-sans">
                {/* Decorative background elements consistent with Landing */}
                <div className="absolute top-40 -left-20 w-80 h-80 bg-shark-blue/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 -right-20 w-80 h-80 bg-shark-yellow/20 rounded-full blur-3xl" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full text-center relative z-10"
                >
                    <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-blue-500/10 border-4 border-white">
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 6 }}
                            className="text-shark-blue"
                        >
                            <History size={48} />
                        </motion.div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-shark-blue-dark mb-8 tracking-tight leading-[1.1]">
                        No dejes que los recuerdos se borren con el tiempo.
                    </h1>

                    <p className="text-slate-500 text-xl font-medium mb-12 leading-relaxed px-4 italic">
                        "Escríbele su historia hoy para que la lea mañana."
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowInvitation(false)}
                        className="bg-shark-blue text-white w-full py-6 rounded-3xl font-bold text-xl shadow-2xl shadow-shark-blue/30 flex items-center justify-center gap-3 transition-all border-b-4 border-shark-blue-dark active:border-b-0 active:translate-y-1"
                    >
                        Abrir Tesoro Familiar <Lock size={20} className="opacity-70" />
                    </motion.button>

                    {!hideInvitation && (
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="mt-8 text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] hover:text-shark-blue transition-colors"
                        >
                            Volver al Dashboard
                        </button>
                    )}
                </motion.div>
            </div>
        );
    }

    return (
        <div className={`${showHeader ? 'min-h-screen bg-slate-50' : 'bg-transparent'} font-sans pb-12`}>
            {/* Consistent Nav/Header */}
            {showHeader && (
                <header className="px-6 py-6 flex items-center justify-between sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
                    <button onClick={() => navigate('/dashboard')} className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-shark-blue transition-colors"><ArrowLeft size={20} /></button>
                    <div className="text-center">
                        <h2 className="text-xl font-black text-shark-blue-dark tracking-tighter uppercase italic flex items-center justify-center gap-2">
                            <Sparkles size={16} className="text-shark-yellow" /> Cápsula del Tiempo
                        </h2>
                        <p className="text-[10px] font-bold text-slate-400 tracking-[0.3em] uppercase">{baby.name || 'Tiburoncito'} • Legado</p>
                    </div>
                    <button
                        onClick={() => setIsWriting(true)}
                        className="bg-shark-yellow text-shark-blue-dark p-3 rounded-2xl shadow-lg border-b-2 border-shark-yellow/50 hover:scale-110 active:scale-95 transition-all"
                    >
                        <Plus size={20} className="stroke-[3px]" />
                    </button>
                </header>
            )}

            <div className={`max-w-2xl mx-auto px-6 ${showHeader ? 'pt-10' : 'pt-0'}`}>

                {/* Main List View */}
                {!isWriting && !viewingLetter && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                        {letters.length === 0 ? (
                            <div className="text-center py-24 px-8 bg-white rounded-[3rem] border-4 border-dashed border-slate-100">
                                <div className="w-20 h-20 bg-shark-blue-light rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl text-shark-blue opacity-50">
                                    <Pen size={32} />
                                </div>
                                <h3 className="text-2xl font-extrabold text-slate-800 mb-4 tracking-tight">Aún no hay cartas escritas</h3>
                                <p className="text-slate-400 mb-10 font-medium leading-relaxed max-w-xs mx-auto text-sm">Este es el comienzo de un hermoso legado. Cuéntale a tu bebé lo que sientes hoy.</p>
                                <button
                                    onClick={() => setIsWriting(true)}
                                    className="bg-shark-blue text-white px-10 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-xl shadow-shark-blue/20 hover:bg-shark-blue-dark transition-all"
                                >
                                    Escribir primer recuerdo
                                </button>
                            </div>
                        ) : (
                            <div className="grid gap-6 px-2">
                                {!showHeader && (
                                    <button
                                        onClick={() => setIsWriting(true)}
                                        className="w-full py-6 mb-4 bg-white rounded-[2rem] border-2 border-dashed border-shark-blue/20 text-shark-blue font-bold flex items-center justify-center gap-3 hover:bg-shark-blue-light/30 transition-all group"
                                    >
                                        <Plus size={20} className="group-hover:scale-125 transition-transform" />
                                        Escribir nuevo recuerdo
                                    </button>
                                )}
                                {letters.map(letter => (
                                    <motion.div
                                        key={letter.id}
                                        whileHover={{ y: -4 }}
                                        onClick={() => setViewingLetter(letter)}
                                        className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all cursor-pointer border border-slate-100 group relative overflow-hidden"
                                    >
                                        <div className="absolute right-[-10px] top-[-10px] w-20 h-20 bg-shark-blue/5 rounded-full" />

                                        <div className="flex justify-between items-start mb-4 relative z-10">
                                            <div>
                                                <h4 className="text-2xl font-extrabold text-slate-800 tracking-tight mb-2">{letter.title}</h4>
                                                <div className="flex flex-wrap gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                    <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-full"><Calendar size={12} className="text-shark-blue" /> {letter.date}</span>
                                                    <span className="flex items-center gap-1.5 bg-shark-blue-light/50 text-shark-blue-dark px-3 py-1.5 rounded-full"><Heart size={12} className="fill-shark-blue text-shark-blue" /> {letter.babyAge}</span>
                                                </div>
                                            </div>
                                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 group-hover:bg-shark-blue group-hover:text-white transition-all shrink-0">
                                                <ChevronRight size={20} />
                                            </div>
                                        </div>
                                        <p className="text-slate-500 line-clamp-2 text-lg font-medium leading-relaxed italic pr-4">
                                            "{letter.content}"
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}

                {/* Writing Form */}
                <AnimatePresence mode="wait">
                    {isWriting && (
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 100 }}
                            className="bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(14,165,233,0.1)] overflow-hidden min-h-[85vh] flex flex-col relative border border-slate-100"
                        >
                            {/* Visual Deco Consistent with Sharky */}
                            <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-shark-blue/10 flex flex-col justify-around py-10 opacity-50">
                                {[...Array(12)].map((_, i) => (
                                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-shark-blue/20 mx-auto" />
                                ))}
                            </div>

                            <div className="p-10 pl-14 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                                <div>
                                    <p className="text-[10px] font-black text-shark-blue uppercase tracking-[0.3em]">Nueva Carta</p>
                                    <h3 className="text-xl text-slate-800 font-extrabold tracking-tight">{new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</h3>
                                </div>
                                <button onClick={() => setIsWriting(false)} className="text-slate-400 font-bold text-xs tracking-widest uppercase hover:text-red-500 transition-colors p-2">Cancelar</button>
                            </div>

                            <div className="flex-1 p-10 pl-14 space-y-8 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/creampaper.png')]">
                                <input
                                    type="text"
                                    placeholder="Título de este momento..."
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full bg-transparent text-4xl font-extrabold text-slate-800 placeholder:text-slate-200 border-none focus:ring-0 p-0 leading-tight tracking-tight outline-none"
                                />

                                <div className="min-h-[300px] relative">
                                    <textarea
                                        placeholder="Querida hija, hoy quiero contarte que..."
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        className="w-full h-full bg-transparent text-3xl text-shark-blue-dark/80 placeholder:text-slate-200 border-none focus:ring-0 p-0 leading-[1.6] handwriting resize-none outline-none"
                                        style={{ minHeight: '300px' }}
                                    />
                                </div>

                                {photo && (
                                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative inline-block mt-4">
                                        <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white w-64 aspect-square shadow-blue-500/10">
                                            <img src={photo} alt="Recuerdo" className="w-full h-full object-cover" />
                                        </div>
                                        <button
                                            onClick={() => setPhoto(null)}
                                            className="absolute top-4 right-4 bg-red-500 text-white p-2.5 rounded-full shadow-lg hover:scale-110 active:scale-90 transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </motion.div>
                                )}
                            </div>

                            <div className="p-10 pl-14 bg-slate-50/50 border-t border-slate-100 flex gap-6">
                                <label className="flex-1 bg-white text-slate-500 h-18 rounded-2xl border-2 border-slate-100 flex items-center justify-center gap-3 cursor-pointer hover:bg-slate-50 hover:border-shark-blue transition-all font-bold uppercase text-[10px] tracking-[0.2em] shadow-sm">
                                    <Camera size={22} className="text-shark-blue opacity-50" /> {photo ? 'Cambiar Foto' : 'Añadir Foto'}
                                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                                </label>
                                <button
                                    onClick={handleSave}
                                    className="flex-[1.5] bg-shark-blue text-white h-18 rounded-2xl shadow-2xl shadow-blue-500/30 flex items-center justify-center gap-3 font-extrabold text-xl hover:bg-shark-blue-dark transition-all active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
                                    disabled={!title.trim() || !content.trim()}
                                >
                                    <Save size={24} /> Guardar Tesoro
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Viewing Letter View */}
                <AnimatePresence mode="wait">
                    {viewingLetter && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[3rem] shadow-[0_50px_150px_rgba(14,165,233,0.15)] overflow-hidden min-h-[85vh] flex flex-col relative bg-[url('https://www.transparenttextures.com/patterns/creampaper.png')] border border-slate-50"
                        >
                            <div className="p-10 flex justify-between items-center">
                                <button onClick={() => setViewingLetter(null)} className="p-3 bg-slate-50 rounded-2xl shadow-sm text-slate-400 hover:text-shark-blue transition-colors"><ArrowLeft size={24} /></button>
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-shark-blue uppercase tracking-[0.4em] leading-none mb-2">Momento Guardado</p>
                                    <p className="text-sm font-bold text-slate-900 uppercase tracking-tighter opacity-50">{viewingLetter.date}</p>
                                </div>
                                <button onClick={() => deleteLetter(viewingLetter.id)} className="p-3 bg-red-50 text-red-300 hover:text-red-500 transition-colors rounded-2xl"><Trash2 size={24} /></button>
                            </div>

                            <div className="p-12 pt-4 flex-1 overflow-y-auto custom-scrollbar">
                                <div className="inline-flex items-center gap-2 bg-shark-blue-light/50 text-shark-blue-dark px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-10 shadow-sm">
                                    <Heart size={14} className="fill-shark-blue text-shark-blue" /> Tenías: {viewingLetter.babyAge}
                                </div>

                                <h3 className="text-5xl font-extrabold text-slate-900 mb-10 leading-tight tracking-tight">{viewingLetter.title}</h3>

                                {viewingLetter.photo && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mb-14 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white shadow-blue-500/10"
                                    >
                                        <img src={viewingLetter.photo} alt="Momento" className="w-full" />
                                    </motion.div>
                                )}

                                <div className="whitespace-pre-wrap text-4xl text-shark-blue-dark/90 leading-[1.6] handwriting pr-6">
                                    {viewingLetter.content}
                                </div>

                                <div className="mt-24 italic text-slate-300 text-center pb-12 border-t border-slate-50 pt-12">
                                    <div className="mb-8 opacity-10">
                                        <Sparkles size={60} className="mx-auto text-shark-blue" />
                                    </div>
                                    <p className="font-sans text-xs font-bold uppercase tracking-widest mb-2 opacity-60">Escrito con amor infinito por,</p>
                                    <p className="font-serif text-3xl font-bold text-shark-blue-dark">Tus Papás</p>
                                    <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ repeat: Infinity, duration: 3 }}>
                                        <Heart className="mx-auto mt-8 text-shark-blue fill-shark-blue" size={48} />
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>

            <style>{`
                .handwriting {
                    font-family: 'Dancing Script', cursive, serif;
                }
                .custom-scrollbar::-webkit-scrollbar {
                  width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                  background: rgba(14, 165, 233, 0.1);
                  border-radius: 10px;
                }
            `}</style>
            <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;700&family=DM+Sans:wght@400;500;700;900&family=Playfair+Display:ital,wght@0,700;1,700&display=swap" rel="stylesheet" />
        </div>
    );
}
