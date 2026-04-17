import { useState } from 'react';
import { Coffee, Pizza, IceCream, Search, LogOut } from 'lucide-react';

const POS = () => {
    const [activeTab, setActiveTab] = useState('MESA');

    return (
        <div className="w-full h-full flex bg-base text-accent">
            {/* Column 1: Navigation (15%) */}
            <nav className="w-[15%] h-full bg-base border-r border-surface-elevated flex flex-col items-center py-6 gap-8">
                <div className="text-primary font-bold text-2xl mb-4">Valle</div>

                <button className="flex flex-col items-center gap-2 p-4 text-primary bg-surface-elevated rounded-xl w-3/4 shadow-soft">
                    <Coffee size={32} />
                    <span className="text-xs font-semibold">Bebidas</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-4 text-accent hover:text-primary hover:bg-surface-elevated rounded-xl w-3/4 transition-colors">
                    <Pizza size={32} />
                    <span className="text-xs font-semibold">Salados</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-4 text-accent hover:text-primary hover:bg-surface-elevated rounded-xl w-3/4 transition-colors">
                    <IceCream size={32} />
                    <span className="text-xs font-semibold">Postres</span>
                </button>

                <div className="mt-auto flex flex-col gap-4 w-full px-4">
                    {/* Cloud / Printer Status Indicators */}
                    <div className="flex justify-around items-center bg-surface-elevated p-3 rounded-xl w-full">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-success shadow-[0_0_8px_#00C896]"></span>
                            <span className="text-xs">☁️</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-error shadow-[0_0_8px_#FF4545]"></span>
                            <span className="text-xs">🖨️</span>
                        </div>
                    </div>

                    <button className="flex justify-center items-center p-3 text-error hover:bg-surface-elevated rounded-xl w-full transition-colors">
                        <LogOut size={24} />
                    </button>
                </div>
            </nav>

            {/* Column 2: Products Grid (55%) */}
            <main className="w-[55%] h-full bg-surface p-6 flex flex-col gap-6 overflow-y-auto">
                {/* Search & Header */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Café Clásico</h1>
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar producto..."
                            className="w-full bg-surface-elevated text-accent rounded-full py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>

                {/* Product Cards Grid */}
                <div className="grid grid-cols-3 gap-6">
                    {/* Example Card */}
                    <div className="bg-surface-elevated rounded-xl overflow-hidden shadow-soft cursor-pointer hover:scale-105 transition-transform">
                        <div className="h-32 bg-gray-700 w-full relative">
                            {/* Fallback image */}
                            <span className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold opacity-30">Café Valle</span>
                        </div>
                        <div className="p-4 flex flex-col">
                            <span className="font-semibold text-lg">Frappé Oreo</span>
                            <span className="text-success font-mono mt-1">$ 65.00</span>
                        </div>
                    </div>

                    {/* Example Card +18 */}
                    <div className="bg-surface-elevated rounded-xl overflow-hidden shadow-soft cursor-pointer hover:scale-105 transition-transform relative">
                        <div className="absolute top-2 right-2 bg-error text-white text-[10px] font-bold px-2 py-1 rounded shadow-soft z-10">
                            +18
                        </div>
                        <div className="h-32 bg-gray-700 w-full relative"></div>
                        <div className="p-4 flex flex-col">
                            <span className="font-semibold text-lg">Carajillo</span>
                            <span className="text-success font-mono mt-1">$ 95.00</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* Column 3: Virtual Ticket (30%) */}
            <aside className="w-[30%] h-full bg-[#F7F4EA] text-base flex flex-col relative">
                {/* Order Type Tabs */}
                <div className="flex w-full">
                    {['MESA', 'LLEVAR', 'DOMICILIO'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-4 font-bold text-sm tracking-wider border-b-4 transition-colors ${activeTab === tab ? 'border-primary text-base bg-[#F7F4EA]' : 'border-transparent text-gray-500 bg-[#E8E4D8]'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Ticket Items */}
                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-mono">
                    <div className="flex justify-between items-start border-b border-gray-300 pb-4">
                        <div className="flex flex-col">
                            <span className="font-bold">1x Frappé Oreo</span>
                            <span className="text-xs text-gray-600">- Deslactosada (+15.00)</span>
                        </div>
                        <span className="font-bold">$ 80.00</span>
                    </div>
                </div>

                {/* Footer Totals & Checkout */}
                <div className="p-4 bg-[#F7F4EA] border-t border-gray-300">
                    <div className="flex justify-between items-center mb-4 text-xl font-bold">
                        <span>Total:</span>
                        <span>$ 80.00</span>
                    </div>
                    <button className="w-full bg-success text-[#F7F4EA] py-5 rounded-xl text-xl font-bold shadow-soft hover:bg-[#00b084] transition-colors">
                        COBRAR
                    </button>
                </div>
            </aside>
        </div>
    );
};

export default POS;
