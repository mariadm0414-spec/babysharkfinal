import { motion } from 'framer-motion';
import {
    ShieldCheck, Star, Users, ArrowRight, CheckCircle2,
    Clock, Heart, Moon, Ruler,
    HelpCircle, ChevronDown, MessageCircle, Info,
    AlertTriangle
} from 'lucide-react';
import { useState, useEffect } from 'react';
import babyImage from '../assets/baby-boy-trona-comiendo-verduras_23-2148742661.avif';

export default function LandingEmotional() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0) {
                    return { hours: 2, minutes: 45, seconds: 0 }; // Reset for evergreen feel or stop
                }
                let s = prev.seconds - 1;
                let m = prev.minutes;
                let h = prev.hours;

                if (s < 0) {
                    s = 59;
                    m -= 1;
                }
                if (m < 0) {
                    m = 59;
                    h -= 1;
                }
                return { hours: h, minutes: m, seconds: s };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">
            {/* Sticky Emergency Banner */}
            <div className="bg-red-600 text-white py-2 px-4 sticky top-0 z-[60] text-center font-black text-xs md:text-sm tracking-widest uppercase animate-pulse">
                ⚠️ ¡ÚLTIMOS CUPOS DISPONIBLES CON EL 90% DE DESCUENTO! ⚠️
            </div>

            {/* Top Utility Bar */}
            <div className="bg-shark-blue text-white py-3 px-4 overflow-hidden hidden md:block border-b border-white/10">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex gap-8 text-[10px] font-extrabold tracking-[0.2em] uppercase">
                        <span className="flex items-center gap-2"><ShieldCheck size={14} /> PAGO 100% SEGURO</span>
                        <span className="flex items-center gap-2"><Users size={14} /> +15,000 MAMÁS ACTIVAS</span>
                    </div>
                    <div className="flex items-center gap-4 bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
                        <span className="text-[10px] font-black uppercase text-shark-yellow whitespace-nowrap">LA OFERTA TERMINA EN:</span>
                        <div className="flex gap-2 font-mono text-lg font-bold">
                            <span>{String(timeLeft.hours).padStart(2, '0')}</span>:
                            <span>{String(timeLeft.minutes).padStart(2, '0')}</span>:
                            <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Nav */}
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100 flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="Sharky Logo" className="w-12 h-12 object-contain" />
                    <span className="text-2xl font-extrabold tracking-tighter text-shark-blue-dark">SharkyApp</span>
                </div>
                <button
                    onClick={() => window.location.href = 'https://pay.hotmart.com/M104831077O?off=rt6q3mue'}
                    className="bg-shark-blue text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-shark-blue-dark transition-all active:scale-95 shadow-lg shadow-shark-blue/20"
                >
                    Quiero acceder →
                </button>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center relative overflow-hidden">
                <div className="absolute top-40 -left-20 w-80 h-80 bg-shark-blue/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 -right-20 w-80 h-80 bg-shark-yellow/10 rounded-full blur-3xl"></div>

                <motion.div {...fadeIn} className="mb-6 inline-flex items-center gap-2 bg-shark-blue-light text-shark-blue px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-shark-blue/10">
                    <Star size={14} fill="currentColor" /> La App #1 para mamás primerizas
                </motion.div>

                <motion.h1
                    {...fadeIn}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-8 text-shark-blue-dark tracking-tight"
                >
                    El regalo más grande que le darás hoy, <span className="text-shark-blue">tu hijo te lo agradecerá toda la vida.</span>
                </motion.h1>

                <motion.p
                    {...fadeIn}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-slate-500 mb-10 max-w-4xl mx-auto font-medium leading-relaxed"
                >
                    No es solo comida, es salud, seguridad y amor en cada bocado. Por menos de lo que cuesta una salida a comer o un paquete de pañales, dale a tu "tiburoncito" el mejor comienzo posible.
                </motion.p>

                <motion.div
                    {...fadeIn}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col items-center justify-center gap-3 mb-16"
                >
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full">
                        <button
                            onClick={() => window.location.href = 'https://pay.hotmart.com/M104831077O?off=rt6q3mue'}
                            className="w-full md:w-auto btn-shark-primary px-10 py-5 text-xl group relative overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center justify-center">
                                Le quiero dar este regalo a mi hijo 🎁 <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                            Pago único de $6.99. Acceso inmediato e ilimitado.
                        </p>
                        <p className="text-[11px] text-red-500 font-black uppercase tracking-tighter flex items-center gap-1">
                            <AlertTriangle size={12} /> ¡Atención! Solo quedan 7 accesos con este precio
                        </p>
                    </div>
                </motion.div>

                {/* Video Mockup */}
                <motion.div
                    {...fadeIn}
                    transition={{ delay: 0.4 }}
                    className="max-w-4xl mx-auto rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/10 border-8 border-white group relative aspect-video"
                >
                    <iframe
                        className="w-full h-full border-0"
                        src="https://www.youtube.com/embed/5F7-wWVW9p4"
                        title="SharkyApp Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </motion.div>
            </section>

            {/* Trust Section */}
            <section className="py-12 bg-white border-y border-slate-100 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-around items-center gap-8 grayscale opacity-60">
                    {['Pediatras-Asoc', 'BLW-Global', 'Nutricion-Infantil', 'Baby-Sleep-Found', 'Safe-Feeding-Co'].map(logo => (
                        <span key={logo} className="font-extrabold text-xl text-slate-400 tracking-tighter">{logo}</span>
                    ))}
                </div>
            </section>

            {/* Pain Points Section */}
            <section className="py-24 px-6 bg-slate-50 overflow-hidden relative">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-shark-blue-dark mb-6 tracking-tight">
                        ¿Te sientes perdida con la alimentación de tu bebé?
                    </h2>
                    <p className="text-lg text-slate-500 font-medium">Sabemos lo estresante que puede ser el inicio de la alimentación complementaria.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {[
                        { text: "Le pides a Google recetas de BLW y ninguna te convence porque parecen complicadas.", emoji: "✍️" },
                        { text: "Pierdes horas buscando qué alimentos puede comer según su edad y sigues con dudas.", emoji: "⌛" },
                        { text: "Ofreces comida con miedo a que se atragante porque no sabes cómo cortarla.", emoji: "💸" },
                        { text: "Sientes que tu bebé siempre come lo mismo y te preocupa que no crezca sano.", emoji: "📊" }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-[2.5rem] border border-slate-200 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="text-4xl bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0">{item.emoji}</div>
                            <p className="text-lg font-bold text-slate-700 leading-snug">{item.text}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Comparison Section */}
            <section className="py-24 px-6 bg-white overflow-hidden border-y border-slate-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-shark-blue-dark mb-4 tracking-tight">¿Cuánto vale su bienestar?</h2>
                        <p className="text-lg text-slate-500 font-medium">A veces gastamos en lo efímero, cuando lo más importante dura para siempre.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            { item: "Una salida a comer 🍔", price: "$15.00", lasting: "Dura 1 hour", color: "text-red-400" },
                            { item: "Un juguete de plástico 🧸", price: "$12.00", lasting: "Se rompe en un mes", color: "text-orange-400" },
                            { item: "Sharky App 🦈", price: "$6.99", lasting: "Salud y cuentos para toda la vida", color: "text-shark-blue", featured: true }
                        ].map((card, i) => (
                            <div key={i} className={`p-8 rounded-[2.5rem] border ${card.featured ? 'border-shark-blue shadow-xl shadow-shark-blue/10 scale-105 bg-shark-blue/5' : 'border-slate-100 bg-slate-50'} flex flex-col items-center text-center transition-transform`}>
                                <h3 className="text-xl font-bold mb-2">{card.item}</h3>
                                <p className={`text-4xl font-black mb-4 ${card.color}`}>{card.price}</p>
                                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">{card.lasting}</p>
                                {card.featured && (
                                    <div className="mt-6 bg-shark-blue text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">LA MEJOR INVERSIÓN</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solution Section */}
            <section className="py-24 px-6 bg-shark-blue-dark text-white overflow-hidden relative">
                <div className="bubble w-40 h-40 -top-10 -right-10 opacity-20"></div>
                <div className="bubble w-20 h-20 bottom-20 left-10 opacity-10"></div>

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-[1.05] tracking-tight">
                            El secreto de las <span className="text-shark-yellow">mamás tranquilas</span> que disfrutan cada bocado
                        </h2>
                        <p className="text-xl text-blue-100/70 mb-10 leading-relaxed font-medium">
                            SharkyApp no es solo un recetario. Es un legado de salud. Los hábitos que formes hoy serán su salud del mañana. Dale la seguridad de crecer fuerte y la magia de un cuento cada noche.
                        </p>
                        <div className="space-y-6">
                            {[
                                { title: "Personalización Total", desc: "Menús basados en los meses exactos de tu bebé." },
                                { title: "Seguridad Garantizada", desc: "Filtro automático para evitar cualquier ingrediente alérgico." },
                                { title: "Cero Improvisación", desc: "Sabes exactamente qué cocinar cada día del año." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-8 h-8 bg-shark-yellow/20 rounded-lg flex items-center justify-center shrink-0 text-shark-yellow">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-extrabold text-shark-yellow">{item.title}</h4>
                                        <p className="text-blue-100/60 font-medium">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => window.location.href = 'https://pay.hotmart.com/M104831077O?off=rt6q3mue'} className="mt-12 btn-shark-yellow px-10 py-5 text-xl group">
                            Le quiero dar este regalo a mi hijo 🎁 <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <div className="relative">
                        <div className="bg-white/10 rounded-[3rem] p-4 backdrop-blur-sm border border-white/10">
                            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] flex items-center justify-center">
                                <img src={babyImage} alt="Bebé comiendo saludable" className="w-full h-full object-cover" />
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-shark-yellow text-shark-blue-dark p-6 rounded-3xl shadow-2xl rotate-3">
                            <p className="font-extrabold text-2xl leading-none">98%</p>
                            <p className="text-xs font-bold uppercase tracking-widest mt-1">Nivel de Satisfacción</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid (premium tools) */}
            <section className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-shark-blue-dark mb-4">Todo lo que SharkyApp hace por ti</h2>
                        <p className="text-slate-400 font-medium tracking-wide uppercase text-xs">Lo que nos hace la herramienta Premium definitiva</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: <Heart className="w-8 h-8" />, color: 'bg-red-50 text-red-500', title: "Menú Tiburoncin", desc: "20 recetas diarias nutritivas: Desayuno, Almuerzo, Merienda y Cena." },
                            { icon: <ShieldCheck className="w-8 h-8" />, color: 'bg-blue-50 text-blue-500', title: "Filtro Inteligente", desc: "Marca una alergia y el sistema oculta todas esas recetas en tiempo real." },
                            { icon: <Ruler className="w-8 h-8" />, color: 'bg-shark-yellow/10 text-shark-yellow-dark', title: "Guía de Cortes BLW", desc: "Fotos reales para servir alimentos de forma segura evitando atragantamientos." },
                            { icon: <Moon className="w-8 h-8" />, color: 'bg-indigo-50 text-indigo-500', title: "365 Cuentos", desc: "Una historia mágica para cada noche del año con modo relax." },
                            { icon: <MessageCircle className="w-8 h-8" />, color: 'bg-green-50 text-green-500', title: "Diario de Reacciones", desc: "Registra qué comida ama y cuál no para informar a tu pediatra." },
                            { icon: <Clock className="w-8 h-8" />, color: 'bg-orange-50 text-orange-500', title: "Filtro por Tiempo", desc: "Recetas de 5, 10 o 15 minutos para mamás sin tiempo." },
                            { icon: <Info className="w-8 h-8" />, color: 'bg-purple-50 text-purple-500', title: "Ebook de Crianza", desc: "Bonus: Guía de crianza respetuosa y gestión de emociones infantiles." },
                            { icon: <Star className="w-8 h-8" />, color: 'bg-yellow-50 text-yellow-500', title: "Versión de por Vida", desc: "Pagas una sola vez y tienes actualizaciones gratuitas para siempre." }
                        ].map((tool, i) => (
                            <motion.div
                                key={i}
                                {...fadeIn}
                                transition={{ delay: i * 0.05 }}
                                className="p-8 rounded-[2rem] border border-slate-100 hover:border-shark-blue/30 transition-all hover:shadow-xl hover:-translate-y-1 bg-white group"
                            >
                                <div className={`w-14 h-14 ${tool.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    {tool.icon}
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-800 mb-2 leading-none">{tool.title}</h3>
                                <p className="text-sm text-slate-500 font-medium leading-relaxed">{tool.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section (Stacked Value) */}
            <section id="pricing" className="py-24 px-6 bg-slate-900 text-white relative overflow-hidden">
                <div className="bubble w-60 h-60 top-1/2 -left-20 opacity-10"></div>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.div {...fadeIn} className="bg-indigo-600 px-6 py-2 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] inline-block mb-6 shadow-xl shadow-indigo-600/30">
                            OFERTA DE LANZAMIENTO · ACCESO DE POR VIDA
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-extrabold mb-4">Accede hoy al precio especial antes de que suba.</h2>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">ESTO ES LO QUE OBTIENES AL ENTRAR A SHARKYAPP:</p>
                    </div>

                    <div className="bg-slate-800/40 rounded-[3rem] p-8 md:p-12 border border-slate-700/50 backdrop-blur-md">
                        <ul className="space-y-6 mb-12">
                            {[
                                { text: "Sistema de Menú Personalizado (6-12 meses)", value: "$15.00" },
                                { text: "Filtro Inteligente de Alergias Dinámico", value: "$12.00" },
                                { text: "Guía de Cortes BLW (Manual de Seguridad)", value: "$8.00" },
                                { text: "365 Noches de Cuentos Infantiles", value: "$14.00" },
                                { text: "Diario de Reacciones & Reporte Pediatra", value: "$7.00" },
                                { text: "Actualizaciones de Recetas para siempre", value: "$29.00" },
                                { text: "BONUS: Ebook Crianza Respetuosa & Emociones", value: "$10.00", isBonus: true }
                            ].map((item, i) => (
                                <li key={i} className={`flex justify-between items-center border-b border-slate-700/50 pb-4 ${item.isBonus ? 'bg-indigo-500/10 -mx-4 px-4 rounded-xl border-none mt-4' : ''}`}>
                                    <span className={`flex items-center gap-3 text-lg font-medium ${item.isBonus ? 'text-shark-yellow' : 'text-slate-300'}`}>
                                        <CheckCircle2 className={item.isBonus ? 'text-shark-yellow shrink-0' : 'text-green-400 shrink-0'} size={20} /> {item.text}
                                    </span>
                                    <span className="text-slate-500 font-extrabold line-through text-sm">{item.value}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                            <div>
                                <p className="text-slate-400 font-extrabold text-xl line-through leading-none mb-1 opacity-50 uppercase tracking-tighter">VALOR TOTAL: $95.00 USD</p>
                                <p className="text-5xl font-extrabold text-shark-yellow drop-shadow-[0_0_20px_rgba(255,230,0,0.3)]">HOY POR SOLO: $6.99 USD</p>
                                <div className="mt-3 flex items-center gap-3 bg-red-600/20 text-red-400 p-3 rounded-2xl border border-red-600/30">
                                    <Clock size={20} className="animate-pulse" />
                                    <div className="text-left leading-none">
                                        <p className="text-xs font-black uppercase tracking-widest">LA OFERTA EXPIIRA EN:</p>
                                        <p className="text-lg font-mono font-bold tracking-widest">
                                            {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <button onClick={() => window.location.href = 'https://pay.hotmart.com/M104831077O?off=rt6q3mue'} className="w-full md:w-auto btn-shark-primary px-12 py-6 text-2xl shadow-[0_20px_40px_rgba(30,132,233,0.3)]">
                                    Le quiero dar este regalo a mi hijo 🎁
                                </button>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                    Pago único de $6.99. Acceso inmediato e ilimitado.
                                </p>
                            </div>
                        </div>

                        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 border-t border-slate-700/50 pt-8 grayscale opacity-50">
                            <div className="flex items-center gap-3">
                                <ShieldCheck size={32} className="text-green-400" />
                                <div className="text-left leading-none">
                                    <p className="font-extrabold">Garantía 7 Días</p>
                                    <p className="text-[10px] font-bold opacity-60">100% DINERO DE VUELTA</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Users size={32} className="text-blue-400" />
                                <div className="text-left leading-none">
                                    <p className="font-extrabold">+15k Miembros</p>
                                    <p className="text-[10px] font-bold opacity-60">COMUNIDAD EXCLUSIVA</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-shark-blue-dark">Preguntas Frecuentes</h2>
                    </div>

                    <div className="space-y-4">
                        {[
                            { q: "¿Tengo que pagar cada mes?", a: "No. SharkyApp es de un solo pago. Una vez que compras el acceso por $6.99, lo tienes para siempre, incluyendo todas las actualizaciones futuras de recetas y cuentos." },
                            { q: "¿Es seguro seguir la guía de cortes?", a: "Absolutamente. Nuestra guía de cortes se basa en protocolos internacionales de seguridad alimentaria para BLW, diseñados para minimizar el riesgo de atragantamiento ofreciendo texturas y formas adecuadas por edad." },
                            { q: "¿Mi bebé tiene alergia múltiple, sirve la app?", a: "Sí. El filtro inteligente te permite marcar múltiples alergias (ej: Huevo y Gluten) y el sistema recalculará instantáneamente todo el menú para mostrarte solo lo seguro." },
                            { q: "¿Cómo accedo a los cuentos?", a: "Dentro de tu panel principal tendrás una sección llamada 'Cuartito de Sueño' donde tienes los 365 cuentos organizados por noche, con un lector especial de bajo brillo para la habitación del bebé." }
                        ].map((faq, i) => (
                            <div key={i} className="border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-slate-50 transition-all"
                                >
                                    <span className="font-bold text-xl text-slate-800">{faq.q}</span>
                                    <ChevronDown className={`transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                                </button>
                                {openFaq === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        className="px-6 pb-6 bg-slate-50/50"
                                    >
                                        <p className="text-slate-500 font-medium leading-relaxed">{faq.a}</p>
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-shark-blue-light p-10 rounded-[2.5rem] border-2 border-dashed border-shark-blue/20">
                        <HelpCircle className="w-12 h-12 text-shark-blue mx-auto mb-4" />
                        <h3 className="text-2xl font-extrabold text-shark-blue-dark mb-2">¿Aún tienes dudas?</h3>
                        <p className="text-slate-500 font-medium mb-6">Nuestro equipo de soporte está listo para ayudarte en lo que necesites.</p>
                        <button className="flex items-center gap-2 bg-white text-shark-blue-dark px-8 py-3 rounded-2xl font-extrabold mx-auto shadow-sm hover:shadow-md transition-all">
                            Hablar con soporte vía WhatsApp <MessageCircle size={20} className="text-green-500" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-50 py-16 px-6 border-t border-slate-200">
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-center md:text-left">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6 justify-center md:justify-start">
                            <img src="/logo.png" alt="Sharky Logo" className="w-10 h-10 object-contain" />
                            <span className="text-xl font-extrabold tracking-tighter text-shark-blue-dark">SharkyApp</span>
                        </div>
                        <p className="text-slate-400 font-medium max-w-sm mx-auto md:mx-0 leading-relaxed mb-6">
                            Ayudamos a las mamás a vivir la etapa más bonita de sus hijos con seguridad, organización y mucho amor.
                        </p>
                        <div className="flex gap-4 justify-center md:justify-start">
                            {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 bg-white border border-slate-200 rounded-xl"></div>)}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-black italic text-slate-800 mb-6 uppercase text-sm tracking-widest">Legal</h4>
                        <ul className="space-y-4 text-slate-500 font-medium">
                            <li><a href="#" className="hover:text-shark-blue transition-colors">Términos de Servicio</a></li>
                            <li><a href="#" className="hover:text-shark-blue transition-colors">Política de Privacidad</a></li>
                            <li><a href="#" className="hover:text-shark-blue transition-colors">Descargos de Responsabilidad</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-extrabold text-slate-800 mb-6 uppercase text-sm tracking-widest">Soporte</h4>
                        <ul className="space-y-4 text-slate-500 font-medium">
                            <li><a href="#" className="hover:text-shark-blue transition-colors">Centro de Ayuda</a></li>
                            <li><a href="#" className="hover:text-shark-blue transition-colors">Preguntas Frecuentes</a></li>
                            <li><a href="#" className="hover:text-shark-blue transition-colors">Contacto Directo</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-16 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
                    © 2026 SharkyApp · Todos los derechos reservados · Inspirado en mamás para mamás.
                </div>
            </footer>
        </div>
    );
}
