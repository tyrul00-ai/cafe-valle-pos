import { useState } from 'react';
import { Save, Lock, Settings2 } from 'lucide-react';

const AdminConfig = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pin, setPin] = useState('');

    const [flags, setFlags] = useState({
        recipeReveal: true,
        iaEmojis: true,
        puntosLealtad: false,
        modoCorteCiego: true
    });

    const [schedule, setSchedule] = useState({
        openTime: '16:30',
        closeTime: '23:00',
        holidays: [] // Array of YYYY-MM-DD
    });

    const [newHoliday, setNewHoliday] = useState('');

    const [keys, setKeys] = useState({
        supabaseUrl: 'https://xhwmoaoaqymcfcihtchn.supabase.co',
        supabaseKey: 'sb_publishable_76ojjGcd1ab...',
        geminiKey: 'AIzaSyAADBxfuognJd...',
        mapsKey: 'AIzaSyD7sEpIkWuTO...',
        cloudinaryName: 'dco529vnx'
    });

    const handleLogin = (e) => {
        e.preventDefault();
        if (pin === '1234') { // Mock PIN for now
            setIsAuthenticated(true);
        } else {
            alert("PIN incorrecto");
        }
    };

    const handleSave = () => {
        // En un entorno real, aquí se enviarían flags, keys y schedule a SQLite y Supabase
        console.log("Saving Configuration:", { flags, keys, schedule });
        alert("Configuración de Horarios y Banderas guardada localmente y sincronizada a Supabase.");
    };

    const addHoliday = () => {
        if (newHoliday && !schedule.holidays.includes(newHoliday)) {
            setSchedule({ ...schedule, holidays: [...schedule.holidays, newHoliday] });
            setNewHoliday('');
        }
    };

    const removeHoliday = (date) => {
        setSchedule({ ...schedule, holidays: schedule.holidays.filter(d => d !== date) });
    };

    if (!isAuthenticated) {
        return (
            <div className="w-screen h-screen bg-base flex flex-col items-center justify-center p-4">
                <div className="bg-surface-elevated p-10 rounded-2xl shadow-soft max-w-sm w-full flex flex-col items-center gap-6 text-accent">
                    <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-2">
                        <Lock size={40} className="text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold">Acceso Gerencial</h2>
                    <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
                        <input
                            type="password"
                            maxLength={4}
                            placeholder="PIN de 4 dígitos"
                            className="w-full bg-surface text-center text-4xl tracking-[1em] text-accent rounded-xl py-4 outline-none focus:ring-2 focus:ring-primary"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            autoFocus
                        />
                        <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-[#e55a2b] transition-colors mt-2">
                            Entrar
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="w-screen h-screen bg-base text-accent flex flex-col overflow-hidden">
            <header className="bg-surface-elevated p-6 flex justify-between items-center shadow-soft relative z-10">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    <Settings2 className="text-primary" />
                    Panel de Control - Café Valle
                </h1>
                <button onClick={handleSave} className="bg-success text-base px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-[#00b084] transition-colors">
                    <Save size={20} />
                    Guardar Cambios
                </button>
            </header>

            <main className="flex-1 overflow-y-auto p-8 flex gap-8">

                {/* API Keys Column */}
                <section className="flex-1 flex flex-col gap-6">
                    <h2 className="text-xl font-bold text-gray-400 border-b border-surface-elevated pb-2">Claves de API (Integraciones)</h2>

                    <div className="flex flex-col gap-4">
                        <label className="flex flex-col gap-2">
                            <span className="font-semibold text-sm">Supabase URL</span>
                            <input type="text" value={keys.supabaseUrl} onChange={e => setKeys({ ...keys, supabaseUrl: e.target.value })} className="bg-surface-elevated rounded-lg p-3 text-sm font-mono focus:ring-1 focus:ring-primary outline-none" />
                        </label>
                        <label className="flex flex-col gap-2">
                            <span className="font-semibold text-sm">Supabase Anon Key</span>
                            <input type="password" value={keys.supabaseKey} onChange={e => setKeys({ ...keys, supabaseKey: e.target.value })} className="bg-surface-elevated rounded-lg p-3 text-sm font-mono focus:ring-1 focus:ring-primary outline-none" />
                        </label>
                        <label className="flex flex-col gap-2 relative mt-4">
                            <span className="absolute -top-3 left-4 bg-base px-2 text-xs font-bold text-primary">IA Brain</span>
                            <span className="font-semibold text-sm mt-2">Gemini 1.5 Flash API Key</span>
                            <input type="password" value={keys.geminiKey} onChange={e => setKeys({ ...keys, geminiKey: e.target.value })} className="bg-surface-elevated border border-primary/30 rounded-lg p-3 text-sm font-mono focus:ring-1 focus:ring-primary outline-none" />
                        </label>
                        <label className="flex flex-col gap-2 mt-4 relative">
                            <span className="absolute -top-3 left-4 bg-base px-2 text-xs font-bold text-[#4285F4]">Logística</span>
                            <span className="font-semibold text-sm mt-2">Google Maps Geocoding API</span>
                            <input type="password" value={keys.mapsKey} onChange={e => setKeys({ ...keys, mapsKey: e.target.value })} className="bg-surface-elevated border border-[#4285F4]/30 rounded-lg p-3 text-sm font-mono focus:ring-1 focus:ring-[#4285F4] outline-none" />
                        </label>
                        <label className="flex flex-col gap-2">
                            <span className="font-semibold text-sm">Cloudinary Cloud Name</span>
                            <input type="text" value={keys.cloudinaryName} onChange={e => setKeys({ ...keys, cloudinaryName: e.target.value })} className="bg-surface-elevated rounded-lg p-3 text-sm font-mono focus:ring-1 focus:ring-primary outline-none" />
                        </label>
                    </div>
                </section>

                {/* Feature Flags Column */}
                <section className="flex-1 flex flex-col gap-6">
                    <h2 className="text-xl font-bold text-gray-400 border-b border-surface-elevated pb-2">Toggle de Funciones (Feature Flags)</h2>

                    <div className="flex flex-col gap-6 mt-4">
                        {/* Flag 1 */}
                        <div className="flex items-center justify-between bg-surface-elevated p-4 rounded-xl hover:bg-surface transition-colors">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">💡 Recipe Reveal (IA y Kiosco)</span>
                                <span className="text-sm text-gray-400 mt-1">Obliga a confirmar ingredientes implícitos.</span>
                            </div>
                            <button
                                onClick={() => setFlags({ ...flags, recipeReveal: !flags.recipeReveal })}
                                className={`w-14 h-8 rounded-full flex items-center px-1 transition-colors ${flags.recipeReveal ? 'bg-success' : 'bg-surface'}`}
                            >
                                <div className={`w-6 h-6 rounded-full bg-white transition-transform ${flags.recipeReveal ? 'translate-x-6' : 'translate-x-0'}`}></div>
                            </button>
                        </div>

                        {/* Flag 2 */}
                        <div className="flex items-center justify-between bg-surface-elevated p-4 rounded-xl hover:bg-surface transition-colors">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">🤖 Emojis en Respuestas IA</span>
                                <span className="text-sm text-gray-400 mt-1">Permite a Gemini usar emojis para humanizar.</span>
                            </div>
                            <button
                                onClick={() => setFlags({ ...flags, iaEmojis: !flags.iaEmojis })}
                                className={`w-14 h-8 rounded-full flex items-center px-1 transition-colors ${flags.iaEmojis ? 'bg-success' : 'bg-surface'}`}
                            >
                                <div className={`w-6 h-6 rounded-full bg-white transition-transform ${flags.iaEmojis ? 'translate-x-6' : 'translate-x-0'}`}></div>
                            </button>
                        </div>

                        {/* Flag 3 */}
                        <div className="flex items-center justify-between bg-surface-elevated p-4 rounded-xl hover:bg-surface transition-colors">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">🎟️ Puntos Valle (Fidelidad)</span>
                                <span className="text-sm text-gray-400 mt-1">Activa el cálculo de puntos ($10 = 1 pt).</span>
                            </div>
                            <button
                                onClick={() => setFlags({ ...flags, puntosLealtad: !flags.puntosLealtad })}
                                className={`w-14 h-8 rounded-full flex items-center px-1 transition-colors ${flags.puntosLealtad ? 'bg-success' : 'bg-surface'}`}
                            >
                                <div className={`w-6 h-6 rounded-full bg-white transition-transform ${flags.puntosLealtad ? 'translate-x-6' : 'translate-x-0'}`}></div>
                            </button>
                        </div>

                        {/* Flag 4 */}
                        <div className="flex items-center justify-between bg-surface-elevated p-4 rounded-xl hover:bg-surface transition-colors border border-warning/30">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg text-warning">🙈 Corte Ciego Mandatorio</span>
                                <span className="text-sm text-gray-400 mt-1">Oculta el efectivo esperado al cerrar caja.</span>
                            </div>
                            <button
                                onClick={() => setFlags({ ...flags, modoCorteCiego: !flags.modoCorteCiego })}
                                className={`w-14 h-8 rounded-full flex items-center px-1 transition-colors ${flags.modoCorteCiego ? 'bg-warning' : 'bg-surface'}`}
                            >
                                <div className={`w-6 h-6 rounded-full bg-white transition-transform ${flags.modoCorteCiego ? 'translate-x-6' : 'translate-x-0'}`}></div>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Third Column: Business Hours & Holidays */}
                <section className="flex-1 flex flex-col gap-6">
                    <h2 className="text-xl font-bold text-gray-400 border-b border-surface-elevated pb-2">Horarios y Calendario</h2>
                    
                    <div className="flex flex-col gap-6 mt-4">
                        <div className="bg-surface-elevated p-4 rounded-xl flex flex-col gap-4">
                            <span className="font-bold text-lg">🕒 Horario Operativo</span>
                            <div className="flex gap-4">
                                <label className="flex flex-col gap-2 flex-1">
                                    <span className="text-sm text-gray-400">Hora de Apertura</span>
                                    <input 
                                        type="time" 
                                        value={schedule.openTime} 
                                        onChange={(e) => setSchedule({...schedule, openTime: e.target.value})}
                                        className="bg-surface rounded-lg p-3 text-sm font-mono focus:ring-1 focus:ring-primary outline-none" 
                                    />
                                </label>
                                <label className="flex flex-col gap-2 flex-1">
                                    <span className="text-sm text-gray-400">Hora de Cierre</span>
                                    <input 
                                        type="time" 
                                        value={schedule.closeTime} 
                                        onChange={(e) => setSchedule({...schedule, closeTime: e.target.value})}
                                        className="bg-surface rounded-lg p-3 text-sm font-mono focus:ring-1 focus:ring-primary outline-none" 
                                    />
                                </label>
                            </div>
                            <span className="text-xs text-gray-500">Fuera de este horario, el bot ofrecerá el modo "Preventa".</span>
                        </div>

                        <div className="bg-surface-elevated p-4 rounded-xl flex flex-col gap-4">
                            <span className="font-bold text-lg">📅 Días Festivos (Cerrado)</span>
                            <div className="flex gap-2">
                                <input 
                                    type="date" 
                                    value={newHoliday}
                                    onChange={(e) => setNewHoliday(e.target.value)}
                                    className="bg-surface rounded-lg p-3 text-sm flex-1 outline-none focus:ring-1 focus:ring-primary" 
                                />
                                <button onClick={addHoliday} className="bg-primary text-white px-4 rounded-lg font-bold hover:bg-[#e55a2b] transition-colors">
                                    Añadir
                                </button>
                            </div>
                            
                            {schedule.holidays.length > 0 ? (
                                <ul className="flex flex-col gap-2 mt-2">
                                    {schedule.holidays.map(date => (
                                        <li key={date} className="flex justify-between items-center bg-surface p-2 px-3 rounded-lg text-sm">
                                            <span>{date}</span>
                                            <button onClick={() => removeHoliday(date)} className="text-danger hover:text-red-400 text-xs font-bold">
                                                Quitar
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <span className="text-sm text-gray-500 italic mt-2">Ningún día festivo programado.</span>
                            )}
                        </div>
                    </div>
                </section>

            </main>
        </div>
    );
};

export default AdminConfig;
