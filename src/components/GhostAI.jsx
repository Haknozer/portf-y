import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiLightningBolt, HiKey, HiCursorClick, HiInformationCircle, HiSparkles } from 'react-icons/hi';

const GhostAI = () => {
    const [isActive, setIsActive] = useState(false);
    const [isSelecting, setIsSelecting] = useState(false);
    const [selectionRect, setSelectionRect] = useState(null);
    const [anchorPoint, setAnchorPoint] = useState({ x: 0, y: 0 });
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [apiKey, setApiKey] = useState(localStorage.getItem('ghost_ai_key') || '');
    const [showKeyInput, setShowKeyInput] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e) => {
            // Alt + A to toggle
            if (e.altKey && (e.key === 'a' || e.key === 'A')) {
                e.preventDefault();
                setIsActive((prev) => !prev);
                setSelectionRect(null);
                setResult(null);
            }
            // ESC to cancel
            if (e.key === 'Escape') {
                setIsActive(false);
                setIsSelecting(false);
                setSelectionRect(null);
                setResult(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const startSelection = (e) => {
        if (!isActive || e.button !== 0) return; // Only left click
        setIsSelecting(true);
        setAnchorPoint({ x: e.clientX, y: e.clientY });
        setSelectionRect({ left: e.clientX, top: e.clientY, width: 0, height: 0 });
    };

    const updateSelection = (e) => {
        if (!isSelecting) return;
        const currentX = e.clientX;
        const currentY = e.clientY;

        const left = Math.min(anchorPoint.x, currentX);
        const top = Math.min(anchorPoint.y, currentY);
        const width = Math.abs(currentX - anchorPoint.x);
        const height = Math.abs(currentY - anchorPoint.y);

        setSelectionRect({ left, top, width, height });
    };

    const endSelection = () => {
        if (!isSelecting) return;
        setIsSelecting(false);

        if (selectionRect && selectionRect.width > 20 && selectionRect.height > 20) {
            handleAnalyze();
        } else {
            setSelectionRect(null);
        }
    };

    const handleAnalyze = async () => {
        if (!apiKey) {
            setShowKeyInput(true);
            return;
        }

        setIsLoading(true);

        // Improved Text Extraction: Extract based on the selection rectangle
        const selectedText = extractTextFromRect(selectionRect);

        if (!selectedText || selectedText.trim().length === 0) {
            setResult("No readable text found in the selected area. Please try highlighting a block of text.");
            setIsLoading(false);
            setIsActive(false);
            return;
        }

        try {
            const prompt = `You are a helpful assistant integrated into a developer portfolio. Analyze and explain this content briefly and clearly. If it's a code snippet, explain its purpose. If it's descriptive text, provide a summary. Content: \n\n${selectedText}`;

            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: {
                        temperature: 0.7,
                        topK: 40,
                        topP: 0.95,
                        maxOutputTokens: 1024,
                    }
                })
            });

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error.message || "API Error");
            }

            const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (aiText) {
                setResult(aiText);
            } else {
                setResult("The AI couldn't generate a response for this content.");
            }
        } catch (error) {
            console.error("Ghost AI Error:", error);
            setResult(`Connection error: ${error.message || "Check your API key and network."}`);
        } finally {
            setIsLoading(false);
            setIsActive(false);
            setSelectionRect(null);
        }
    };

    const extractTextFromRect = (rect) => {
        const { left, top, width, height } = rect;
        const right = left + width;
        const bottom = top + height;

        const elements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, li, button, code, pre');
        const texts = [];

        elements.forEach(el => {
            const bounds = el.getBoundingClientRect();
            // Check if the element overlaps with the selection rectangle
            if (
                bounds.left < right &&
                bounds.right > left &&
                bounds.top < bottom &&
                bounds.bottom > top
            ) {
                // If it overlaps, get its text
                const text = el.innerText || el.textContent;
                if (text && text.trim()) {
                    texts.push(text.trim());
                }
            }
        });

        // Remove duplicates and join
        return [...new Set(texts)].join('\n').substring(0, 2000);
    };

    const saveApiKey = (e) => {
        e.preventDefault();
        const key = e.target.elements.key.value.trim();
        if (key) {
            setApiKey(key);
            localStorage.setItem('ghost_ai_key', key);
            setShowKeyInput(false);
            // If we were waiting for analysis, trigger it
            if (selectionRect) handleAnalyze();
        }
    };

    return (
        <div className="ghost-ai-root">
            {/* Selection Overlay */}
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] bg-black/50 cursor-crosshair select-none overflow-hidden"
                        onMouseDown={startSelection}
                        onMouseMove={updateSelection}
                        onMouseUp={endSelection}
                    >
                        {/* Instruction Overlay */}
                        {!isSelecting && !selectionRect && (
                            <motion.div
                                initial={{ y: -20 }}
                                animate={{ y: 0 }}
                                className="absolute top-10 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-sky-500/30 px-6 py-3 rounded-full backdrop-blur-md shadow-2xl flex items-center gap-3"
                            >
                                <HiCursorClick className="text-sky-400 text-xl" />
                                <span className="text-sky-100 font-medium">Click and drag to select an area</span>
                            </motion.div>
                        )}

                        {/* The Selection Box */}
                        {selectionRect && (
                            <div
                                className="absolute border-2 border-sky-400 bg-sky-400/10 shadow-[0_0_20px_rgba(56,189,248,0.4)]"
                                style={{
                                    left: selectionRect.left,
                                    top: selectionRect.top,
                                    width: selectionRect.width,
                                    height: selectionRect.height,
                                }}
                            >
                                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-sky-300" />
                                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-sky-300" />
                                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-sky-300" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-sky-300" />
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Analysis UI / Result Popup */}
            <AnimatePresence>
                {(result || isLoading) && (
                    <motion.div
                        initial={{ opacity: 0, x: 100, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 100, scale: 0.9 }}
                        transition={{ type: 'spring', damping: 20 }}
                        className="fixed bottom-10 right-10 z-[10000] w-[90vw] max-w-sm md:max-w-md bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                        {/* Header */}
                        <div className="px-5 py-4 bg-gradient-to-r from-sky-500/10 to-transparent border-b border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-8 h-8 rounded-lg overflow-hidden border border-sky-500/30 shadow-[0_0_10px_rgba(56,189,248,0.2)]">
                                        <img src={`${import.meta.env.BASE_URL}ghost_ai.png`} alt="Ghost AI" className="w-full h-full object-cover" />
                                    </div>
                                    <motion.div
                                        animate={{ opacity: [0.1, 0.3, 0.1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute inset-0 bg-sky-400 blur-md rounded-full -z-10"
                                    />
                                </div>
                                <span className="font-bold text-xs tracking-[0.2em] text-slate-300 uppercase">Ghost AI Analyst</span>
                            </div>
                            <button
                                onClick={() => { setResult(null); setIsLoading(false); }}
                                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-all"
                            >
                                <HiX />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            {isLoading ? (
                                <div className="flex flex-col items-center justify-center py-10 space-y-4">
                                    <div className="relative">
                                        <div className="w-12 h-12 border-4 border-sky-500/20 rounded-full" />
                                        <div className="absolute inset-0 w-12 h-12 border-4 border-t-sky-400 rounded-full animate-spin" />
                                    </div>
                                    <p className="text-slate-400 text-sm font-medium animate-pulse">Consulting the oracle...</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="prose prose-invert prose-sm max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                                        <p className="text-slate-300 leading-relaxed text-[15px]">
                                            {result}
                                        </p>
                                    </div>
                                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                            <HiInformationCircle className="text-xs" /> Generated by Gemini 1.5 Flash
                                        </span>
                                        <button
                                            onClick={() => { setResult(null); setIsActive(true); }}
                                            className="text-xs text-sky-400 hover:text-sky-300 font-bold transition-colors"
                                        >
                                            New Selection
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* API Key Form */}
            <AnimatePresence>
                {showKeyInput && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[10001] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-slate-900 border border-slate-700/50 p-8 rounded-[2rem] max-w-md w-full shadow-3xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 blur-[60px] rounded-full -mr-16 -mt-16" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-14 h-14 bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/20 overflow-hidden">
                                        <img src={`${import.meta.env.BASE_URL}ghost_ai.png`} alt="Ghost AI" className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white tracking-tight">AI Access</h3>
                                        <p className="text-slate-400 text-sm">Powered by Google Gemini</p>
                                    </div>
                                </div>

                                <form onSubmit={saveApiKey} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">API Key</label>
                                        <input
                                            name="key"
                                            type="password"
                                            required
                                            autoFocus
                                            placeholder="Paste your API key here..."
                                            className="w-full bg-slate-800/50 border border-slate-700 px-5 py-4 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/50 transition-all font-mono"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        <button
                                            type="submit"
                                            className="w-full bg-white text-black hover:bg-sky-400 hover:text-white font-black py-4 rounded-xl transition-all duration-300 transform active:scale-[0.98]"
                                        >
                                            ACTIVATE ENGINE
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowKeyInput(false)}
                                            className="text-sm text-slate-500 hover:text-slate-300 transition-colors font-medium py-2"
                                        >
                                            Stay offline
                                        </button>
                                    </div>
                                </form>

                                <div className="mt-8 pt-6 border-t border-slate-800/50">
                                    <div className="flex items-start gap-3 bg-slate-800/30 p-4 rounded-xl">
                                        <HiInformationCircle className="text-sky-400 text-xl shrink-0 mt-0.5" />
                                        <p className="text-slate-500 text-[11px] leading-relaxed">
                                            Your key is saved in your browser's local storage and used directly for Google's API calls. We never record or store your key.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GhostAI;
