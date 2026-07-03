"use client";

import { useState, useRef, useEffect } from "react";

const generateUpcomingDates = () => {
    const dates = [];
    const today = new Date();
    const days = ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sâm"];
    const months = [
        "Ian",
        "Feb",
        "Mar",
        "Apr",
        "Mai",
        "Iun",
        "Iul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ];

    for (let i = 1; i <= 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        dates.push({
            fullValue: d.toISOString().split("T")[0],
            dayName: days[d.getDay()],
            dayNum: d.getDate(),
            monthName: months[d.getMonth()],
        });
    }
    return dates;
};

// Orele începând de la 15:00
const availableTimes = [
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
    "23:00",
];

export default function Home() {
    const [step, setStep] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);
    const [noBtnStyle, setNoBtnStyle] = useState<React.CSSProperties>({});
    const [upcomingDates, setUpcomingDates] = useState<any[]>([]);

    useEffect(() => {
        setUpcomingDates(generateUpcomingDates());
    }, []);

    const [formData, setFormData] = useState({
        dateType: "",
        customDateType: "",
        date: "",
        time: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Algoritm de evadare pentru butonul "Nu"
    const handleNoInteraction = () => {
        if (!containerRef.current) return;

        const containerRect = containerRef.current.getBoundingClientRect();
        const btnWidth = 100;
        const btnHeight = 56;
        const padding = 24;

        const minTop = containerRect.height / 2;
        const maxTop = containerRect.height - btnHeight - padding;
        const maxLeft = containerRect.width - btnWidth - padding;

        const randomX = Math.random() * (maxLeft - padding) + padding;
        const randomY = Math.random() * (maxTop - minTop) + minTop;

        setNoBtnStyle({
            position: "absolute",
            left: `${randomX}px`,
            top: `${randomY}px`,
            transition: "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
            zIndex: 40,
        });
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            Activitate:
                formData.dateType === "custom"
                    ? formData.customDateType
                    : formData.dateType,
            Data: formData.date,
            Ora: formData.time,
        };

        try {
            const response = await fetch("https://formspree.io/f/xeebvenn", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(payload),
            });
            if (response.ok) setStep(4);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#FFF0F5] text-rose-950 flex flex-col items-center justify-center p-5 antialiased relative overflow-hidden font-sans selection:bg-rose-300/50">
            {/* Liquid Aura Styling */}
            <style jsx global>{`
                @keyframes float1 {
                    0%,
                    100% {
                        transform: translate(0, 0) scale(1) rotate(0deg);
                    }
                    50% {
                        transform: translate(50px, -50px) scale(1.1)
                            rotate(5deg);
                    }
                }
                @keyframes float2 {
                    0%,
                    100% {
                        transform: translate(0, 0) scale(1) rotate(0deg);
                    }
                    50% {
                        transform: translate(-40px, 40px) scale(1.15)
                            rotate(-5deg);
                    }
                }
                .hide-scroll::-webkit-scrollbar {
                    display: none;
                }
                .hide-scroll {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>

            {/* Fundal vibrant și cald (Fără gri, fără negru) */}
            <div
                className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-pink-400/50 via-rose-300/40 to-transparent rounded-full blur-[90px] pointer-events-none"
                style={{ animation: "float1 12s infinite ease-in-out" }}
            />
            <div
                className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-tl from-orange-300/50 via-rose-400/30 to-transparent rounded-full blur-[100px] pointer-events-none"
                style={{ animation: "float2 15s infinite ease-in-out" }}
            />

            {/* Card Principal: Sticlă Groasă cu Umbre Interioare (Jewel effect) */}
            <div
                ref={containerRef}
                className="w-full max-w-[420px] min-h-[540px] bg-white/30 backdrop-blur-2xl rounded-[40px] p-8 border-[1.5px] border-white/60 shadow-[0_24px_80px_rgba(225,29,72,0.15),inset_0_4px_10px_rgba(255,255,255,0.8)] flex flex-col justify-between relative overflow-hidden transition-all duration-500 z-10"
            >
                {/* STEP 1: Intro */}
                {step === 1 && (
                    <div className="flex flex-col items-center justify-center flex-1 space-y-10 py-6 animate-[fadeIn_0.5s_ease-out]">
                        <div className="w-24 h-24 bg-gradient-to-br from-white/80 to-white/30 border border-white/80 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(225,29,72,0.2),inset_0_4px_10px_rgba(255,255,255,1)] relative z-10 backdrop-blur-md">
                            <span className="text-5xl animate-bounce drop-shadow-md">
                                🥂
                            </span>
                        </div>

                        <div className="space-y-4 text-center px-2">
                            <h1 className="text-3xl font-extrabold tracking-tight text-rose-950">
                                Vrei să ne vedem ?
                            </h1>
                            <p className="text-[16px] text-rose-900/70 font-medium leading-relaxed">
                                Am o idee în minte, dar detaliile aș vrea să le
                                construim împreună.
                            </p>
                        </div>

                        <div className="flex items-center justify-center gap-4 w-full h-14 relative pt-6">
                            <button
                                onClick={() => setStep(2)}
                                className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-400 hover:to-pink-400 text-white font-bold h-14 rounded-full shadow-[0_10px_25px_rgba(225,29,72,0.4)] transition-all active:scale-[0.96] z-10 text-[16px] tracking-wide"
                            >
                                DA
                            </button>

                            <button
                                onMouseEnter={handleNoInteraction}
                                onTouchStart={handleNoInteraction}
                                style={noBtnStyle}
                                className="w-[100px] bg-white/50 hover:bg-white/70 text-rose-900 font-bold h-14 rounded-full border-[1.5px] border-white/80 shadow-sm backdrop-blur-md transition-all duration-200 text-[16px]"
                            >
                                Nu
                            </button>
                        </div>
                    </div>
                )}

                {/* STEP 2: Selecție Radiantă */}
                {step === 2 && (
                    <div className="flex flex-col flex-1 justify-between space-y-6 animate-[fadeIn_0.5s_ease-out]">
                        <div>
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-extrabold tracking-tight text-rose-950">
                                    Unde mergem ?
                                </h2>
                                <p className="text-[16px] text-rose-900/60 mt-1 font-medium">
                                    Am doar 2 idei...
                                </p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    {
                                        id: "cina",
                                        label: "Mâncăm ceva ?",
                                        desc: "Simplu, relaxant.",
                                        icon: "🍷",
                                    },
                                    {
                                        id: "plimbare",
                                        label: "Plimbare.",
                                        desc: "Fără grabă, la povești.",
                                        icon: "✨",
                                    },
                                    {
                                        id: "custom",
                                        label: "Surprinde-mă",
                                        desc: "Scrie ideea ta aici",
                                        icon: "🖋️",
                                    },
                                ].map((opt) => {
                                    const isSelected =
                                        formData.dateType === opt.id;
                                    return (
                                        <label
                                            key={opt.id}
                                            className={`flex items-center p-4 rounded-[24px] border-[1.5px] transition-all duration-300 cursor-pointer ${isSelected ? "bg-gradient-to-r from-rose-500 to-pink-500 border-transparent shadow-[0_12px_25px_rgba(225,29,72,0.3)] transform scale-[1.03]" : "bg-white/40 border-white/60 hover:bg-white/60"}`}
                                        >
                                            <input
                                                type="radio"
                                                name="dateType"
                                                checked={isSelected}
                                                onChange={() =>
                                                    handleInputChange(
                                                        "dateType",
                                                        opt.id,
                                                    )
                                                }
                                                className="sr-only"
                                            />
                                            <div
                                                className={`text-2xl mr-4 w-12 h-12 flex items-center justify-center rounded-full transition-colors ${isSelected ? "bg-white/20 text-white shadow-inner" : "bg-white/60 shadow-sm"}`}
                                            >
                                                {opt.icon}
                                            </div>
                                            <div className="flex flex-col">
                                                <span
                                                    className={`text-[16px] font-bold transition-colors ${isSelected ? "text-white" : "text-rose-950"}`}
                                                >
                                                    {opt.label}
                                                </span>
                                                <span
                                                    className={`text-[13px] font-medium mt-0.5 ${isSelected ? "text-rose-100" : "text-rose-900/60"}`}
                                                >
                                                    {opt.desc}
                                                </span>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>

                            {formData.dateType === "custom" && (
                                <div className="mt-4 animate-[slideDown_0.3s_ease-out]">
                                    <textarea
                                        placeholder="Spune-mi la ce te-ai gândit..."
                                        value={formData.customDateType}
                                        onChange={(e) =>
                                            handleInputChange(
                                                "customDateType",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full p-4 bg-white/50 border-[1.5px] border-white/70 rounded-[24px] focus:outline-none focus:bg-white/80 focus:border-rose-400 focus:ring-4 focus:ring-rose-200/50 text-rose-950 font-medium placeholder-rose-900/40 resize-none transition-all shadow-inner"
                                        rows={2}
                                    />
                                </div>
                            )}
                        </div>

                        <button
                            disabled={
                                !formData.dateType ||
                                (formData.dateType === "custom" &&
                                    !formData.customDateType)
                            }
                            onClick={() => setStep(3)}
                            className="w-full bg-rose-950 hover:bg-rose-900 disabled:bg-white/40 disabled:text-rose-900/30 disabled:border-white/50 text-white font-bold h-14 rounded-full transition-all active:scale-[0.98] text-[16px] tracking-wide mt-2 shadow-[0_10px_25px_rgba(76,5,25,0.3)] disabled:shadow-none border border-transparent"
                        >
                            Continuă
                        </button>
                    </div>
                )}

                {/* STEP 3: Time & Date (Bule de sticlă colorată) */}
                {step === 3 && (
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col flex-1 justify-between animate-[fadeIn_0.5s_ease-out]"
                    >
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-2xl font-extrabold tracking-tight text-rose-950">
                                    Alege momentul
                                </h2>
                                <p className="text-sm text-rose-900/60 mt-1 font-medium">
                                    Selectează ziua și ora perfectă.
                                </p>
                            </div>

                            {/* Zile - Bubbles */}
                            <div className="space-y-3">
                                <label className="text-[12px] font-bold text-rose-900/50 uppercase tracking-widest pl-2">
                                    Ziua
                                </label>
                                <div className="flex gap-3 overflow-x-auto hide-scroll pb-4 pt-1 snap-x snap-mandatory -mx-4 px-4">
                                    {upcomingDates.map((d, idx) => {
                                        const isSelected =
                                            formData.date === d.fullValue;
                                        return (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() =>
                                                    handleInputChange(
                                                        "date",
                                                        d.fullValue,
                                                    )
                                                }
                                                className={`flex flex-col items-center justify-center min-w-[76px] h-[96px] rounded-full border-[1.5px] transition-all shrink-0 snap-center ${isSelected ? "bg-gradient-to-b from-rose-500 to-pink-500 border-transparent text-white shadow-[0_10px_20px_rgba(225,29,72,0.4)] transform -translate-y-1" : "bg-white/40 border-white/60 text-rose-900 hover:bg-white/60 shadow-sm"}`}
                                            >
                                                <span
                                                    className={`text-[11px] font-bold uppercase tracking-wide ${isSelected ? "text-rose-100" : "text-rose-900/50"}`}
                                                >
                                                    {d.dayName}
                                                </span>
                                                <span className="text-[28px] font-extrabold mt-1 mb-0.5">
                                                    {d.dayNum}
                                                </span>
                                                <span
                                                    className={`text-[11px] font-bold ${isSelected ? "text-rose-100" : "text-rose-900/50"}`}
                                                >
                                                    {d.monthName}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Ore - Pills */}
                            <div className="space-y-3">
                                <label className="text-[12px] font-bold text-rose-900/50 uppercase tracking-widest pl-2">
                                    Ora
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {availableTimes.map((t) => {
                                        const isSelected = formData.time === t;
                                        return (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() =>
                                                    handleInputChange("time", t)
                                                }
                                                className={`h-12 rounded-full border-[1.5px] font-bold text-[15px] transition-all ${isSelected ? "bg-gradient-to-r from-rose-500 to-pink-500 border-transparent text-white shadow-[0_8px_15px_rgba(225,29,72,0.3)]" : "bg-white/40 border-white/60 text-rose-900 hover:bg-white/60 shadow-sm"}`}
                                            >
                                                {t}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-6">
                            <button
                                type="button"
                                onClick={() => setStep(2)}
                                className="w-[30%] bg-white/40 hover:bg-white/60 text-rose-900 font-bold h-14 rounded-full border-[1.5px] border-white/80 transition-all text-[15px] active:scale-95 backdrop-blur-md shadow-sm"
                            >
                                Înapoi
                            </button>
                            <button
                                type="submit"
                                disabled={
                                    isSubmitting ||
                                    !formData.date ||
                                    !formData.time
                                }
                                className="flex-1 bg-rose-950 hover:bg-rose-900 disabled:bg-white/40 disabled:text-rose-900/30 disabled:border-white/50 border border-transparent text-white font-bold h-14 rounded-full transition-all active:scale-[0.98] shadow-[0_10px_25px_rgba(76,5,25,0.3)] disabled:shadow-none text-[15px] tracking-wide"
                            >
                                {isSubmitting
                                    ? "Se trimite..."
                                    : "Trimite invitația"}
                            </button>
                        </div>
                    </form>
                )}

                {/* STEP 4: Success Message */}
                {step === 4 && (
                    <div className="flex flex-col items-center justify-center flex-1 my-auto space-y-8 text-center animate-[scaleUp_0.5s_cubic-bezier(0.25,1,0.5,1)]">
                        <div className="relative">
                            <div className="absolute inset-0 bg-pink-400/40 blur-2xl rounded-full" />
                            <div className="w-24 h-24 bg-gradient-to-br from-white/80 to-white/30 border border-white/80 rounded-full flex items-center justify-center text-4xl shadow-[0_10px_30px_rgba(225,29,72,0.2),inset_0_4px_10px_rgba(255,255,255,1)] relative z-10 backdrop-blur-md">
                                💌
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h1 className="text-3xl font-extrabold tracking-tight text-rose-950">
                                Perfect!
                            </h1>
                            <p className="text-[16px] text-rose-900/70 font-medium px-4 leading-relaxed">
                                Răspunsul tău a ajuns la mine. Ești o scumpă!
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
