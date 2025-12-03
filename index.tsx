
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

// --- ASSETS & CONSTANTS ---
const ASSETS = {
    bg: {
        pc: 'https://storage.googleapis.com/grumpy/home-bg-pc',
        mb: 'https://storage.googleapis.com/grumpy/home-bg-mb'
    },
    videos: [
        // Validated Kids Stories < 10 mins
        { id: 'Maiden_M8nE', title: 'The Lion and the Mouse' },
        { id: '75NQu0G_N9c', title: 'The Three Little Pigs' },
        { id: 'PD7d9k18s54', title: 'Goldilocks and the Three Bears' },
        { id: '0DL-5cT_yN8', title: 'The Ugly Duckling' },
        { id: 'Ir0Mc6Q_Ihs', title: 'Little Red Riding Hood' },
        { id: '8uJ0rJ7kXkU', title: 'The Very Hungry Caterpillar' }
    ],
    music: [
        { title: 'Pug', src: 'https://storage.googleapis.com/grumpy/01-pug.mp3', cover: 'https://storage.googleapis.com/grumpy/cover01.png' },
        { title: 'Buddha', src: 'https://storage.googleapis.com/grumpy/02-budda.mp3', cover: 'https://storage.googleapis.com/grumpy/cover02.png' },
        { title: 'Happy', src: "https://storage.googleapis.com/grumpy/03-if%20you're%20happy.mp3", cover: 'https://storage.googleapis.com/grumpy/cover03.png' },
        { title: 'Xmas', src: 'https://storage.googleapis.com/grumpy/04-xmas.mp3', cover: 'https://storage.googleapis.com/grumpy/cover04.png' },
        { title: 'Sulan', src: 'https://storage.googleapis.com/grumpy/05-sulan.mp3', cover: 'https://storage.googleapis.com/grumpy/cover05.png' },
        { title: 'Two Tigers', src: 'https://storage.googleapis.com/grumpy/06-tigers', cover: 'https://storage.googleapis.com/grumpy/cover06.png' }
    ],
    templates: [
        { 
            id: 1, 
            bg: 'https://storage.googleapis.com/grumpy/photo%20frame_01.png', 
            deco: 'https://storage.googleapis.com/grumpy/photo%20frame_01_Deco.png',
            name: "Starry"
        },
        { 
            id: 2, 
            bg: 'https://storage.googleapis.com/grumpy/photo%20frame_02.png', 
            deco: 'https://storage.googleapis.com/grumpy/photo%20frame_02_Deco-1.png',
            name: "Cute" 
        },
        { 
            id: 3, 
            bg: 'https://storage.googleapis.com/grumpy/photo%20frame_03.png', 
            deco: 'https://storage.googleapis.com/grumpy/photo%20frame_03_Deco.png',
            name: "Magic" 
        }
    ],
    stickers: ['🎀', '✨', '🌈', '🕶️', '🐰', '💖', '🍭', '🦄', '👽', '⭐']
};

// --- ICONS ---
const IconHeart = ({ filled, onClick }: { filled: boolean, onClick: () => void }) => (
    <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "#ff006e" : "none"} stroke="#ff006e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="cursor-pointer transition-transform hover:scale-110">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
);
const IconPlay = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>);
const IconPause = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>);
const IconCamera = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>);
const IconDownload = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>);
const IconLoop = ({ one }: { one: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 2l4 4-4 4"/>
        <path d="M3 11v-1a4 4 0 0 1 4-4h14"/>
        <path d="M7 22l-4-4 4-4"/>
        <path d="M21 13v1a4 4 0 0 1-4 4H3"/>
        {one && <text x="10" y="15" fontSize="8" fontWeight="bold" fill="currentColor">1</text>}
    </svg>
);
const IconHome = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>);

// --- COMPONENT: MUSIC PLAYER ---
const MusicPlayer = ({ onOpenList }: { onOpenList?: () => void }) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loopOne, setLoopOne] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) audioRef.current.pause();
        else audioRef.current.play();
        setIsPlaying(!isPlaying);
    };

    const handleEnded = () => {
        if (loopOne) {
            audioRef.current?.play();
        } else {
            nextSong();
        }
    };

    const nextSong = () => {
        const next = (currentIdx + 1) % ASSETS.music.length;
        setCurrentIdx(next);
    };

    useEffect(() => {
        if (isPlaying && audioRef.current) {
             audioRef.current.play().catch(() => setIsPlaying(false));
        }
    }, [currentIdx]);

    return (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white/90 backdrop-blur-sm text-black p-3 rounded-2xl shadow-xl border-2 border-y2k-pink z-50 flex items-center gap-3">
            <img 
                src={ASSETS.music[currentIdx].cover} 
                alt="cover" 
                className={`w-12 h-12 rounded-full border border-gray-300 cursor-pointer ${isPlaying ? 'animate-spin-slow' : ''}`} 
                onClick={onOpenList}
            />
            <div className="flex-1 overflow-hidden">
                <div className="font-bold text-sm truncate cursor-pointer" onClick={onOpenList}>{ASSETS.music[currentIdx].title}</div>
                <div className="text-xs text-gray-500">Guapi Radio</div>
            </div>
            <div className="flex items-center gap-2">
                <button 
                    onClick={() => setLoopOne(!loopOne)} 
                    className={`p-2 rounded-full transition-colors ${loopOne ? 'text-y2k-pink bg-pink-100' : 'text-gray-400 hover:bg-gray-100'}`}
                    title="Loop Mode"
                >
                    <IconLoop one={loopOne} />
                </button>
                <button onClick={togglePlay} className="p-3 bg-y2k-pink text-white rounded-full hover:bg-pink-400 shadow-md">
                    {isPlaying ? <IconPause /> : <IconPlay />}
                </button>
                <button onClick={nextSong} className="text-xs font-bold text-y2k-blue hover:underline">Next</button>
            </div>
            <audio ref={audioRef} src={ASSETS.music[currentIdx].src} onEnded={handleEnded}></audio>
        </div>
    );
};

// --- COMPONENT: CAMERA BOOTH ---
const CameraBooth = ({ onBack }: { onBack: () => void }) => {
    // Steps: capture -> (if 4-cut: template) -> stickers -> result
    const [step, setStep] = useState<'capture' | 'template_select' | 'stickers' | 'processing' | 'result'>('capture');
    
    // Modes
    const [mode, setMode] = useState<'single' | '4cut'>('single');
    const [useTimer, setUseTimer] = useState(true); // Default Timer ON
    
    const [selectedTemplate, setSelectedTemplate] = useState<any>(ASSETS.templates[0]);
    const [photos, setPhotos] = useState<string[]>([]);
    const [countdown, setCountdown] = useState<number | string | null>(null);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    
    // Sticker Logic
    const [stickers, setStickers] = useState<{id: number, content: string, x: number, y: number}[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [dragId, setDragId] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // 1. Initialize Camera
    useEffect(() => {
        let stream: MediaStream | null = null;
        const startCamera = async () => {
            try {
                // Request high resolution for clear photos
                stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { 
                        facingMode: "user",
                        width: { ideal: 1920 },
                        height: { ideal: 1080 }
                    } 
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera error:", err);
                alert("Unable to access camera. Please check permissions.");
            }
        };

        if (step === 'capture') {
            startCamera();
        }

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [step]);

    // 2. Capture Sequence
    const handleCaptureBtn = () => {
        if (photos.length > 0) setPhotos([]); // Clear previous if any
        
        const maxPhotos = mode === 'single' ? 1 : 4;
        let count = 0;

        const captureRoutine = () => {
            if (count >= maxPhotos) {
                // Next Step
                if (mode === '4cut') setStep('template_select');
                else setStep('stickers');
                return;
            }

            const snap = () => {
                takePhoto();
                count++;
                if (count < maxPhotos) {
                    setTimeout(captureRoutine, 1000);
                } else {
                    setTimeout(() => {
                        if (mode === '4cut') setStep('template_select');
                        else setStep('stickers');
                    }, 500);
                }
            };

            if (useTimer) {
                setCountdown(3);
                let timer = 3;
                const intv = setInterval(() => {
                    timer--;
                    setCountdown(timer);
                    if (timer === 0) {
                        clearInterval(intv);
                        snap();
                    }
                }, 1000);
            } else {
                snap();
            }
        };

        captureRoutine();
    };

    const takePhoto = () => {
        if (!videoRef.current) return;
        const video = videoRef.current;
        const canvas = document.createElement('canvas');
        // Use video actual size
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
            // Flip horizontally
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
            ctx.drawImage(video, 0, 0);
            setPhotos(prev => [...prev, canvas.toDataURL('image/png')]);
            setCountdown("FLASH");
            setTimeout(() => setCountdown(null), 200); // Clear flash text
        }
    };

    // 3. Sticker & Dragging
    const addSticker = (emoji: string) => {
        setStickers([...stickers, {
            id: Date.now(),
            content: emoji,
            x: 50,
            y: 50
        }]);
    };

    const handleDragStart = (e: React.MouseEvent | React.TouchEvent, id: number) => {
        setDragId(id);
        setIsDragging(true);
    };

    const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging || !containerRef.current || dragId === null) return;
        
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

        const rect = containerRef.current.getBoundingClientRect();
        
        // Constrain to container
        const xPct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
        const yPct = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));

        setStickers(prev => prev.map(s => 
            s.id === dragId ? { ...s, x: xPct, y: yPct } : s
        ));
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        setDragId(null);
    };

    // 4. Generate Result
    const generateResult = async () => {
        setStep('processing');
        // Yield to render to ensure canvas element exists or loading state shows
        setTimeout(async () => {
            await drawComposite();
            setStep('result');
        }, 100);
    };

    const drawComposite = async () => {
         const canvas = canvasRef.current;
         if (!canvas) return;
         const ctx = canvas.getContext('2d');
         if (!ctx) return;

         const loadImage = (src: string): Promise<HTMLImageElement> => new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = src;
         });

         try {
            if (mode === 'single') {
                // Single Mode: 1:1 or 4:3. Let's do 4:3 to match webcam usually
                const W = 1200;
                const H = 900;
                canvas.width = W;
                canvas.height = H;

                // 1. Photo
                const pImg = await loadImage(photos[0]);
                // Crop center fit
                const sRatio = pImg.width / pImg.height;
                const dRatio = W / H;
                let sx, sy, sWidth, sHeight;
                if (sRatio > dRatio) {
                    sHeight = pImg.height;
                    sWidth = sHeight * dRatio;
                    sx = (pImg.width - sWidth) / 2; sy = 0;
                } else {
                    sWidth = pImg.width;
                    sHeight = sWidth / dRatio;
                    sx = 0; sy = (pImg.height - sHeight) / 2;
                }
                ctx.drawImage(pImg, sx, sy, sWidth, sHeight, 0, 0, W, H);
                
                // 2. Simple Border (Optional, or just stickers)
                // Let's draw a simple white border
                ctx.lineWidth = 40;
                ctx.strokeStyle = 'white';
                ctx.strokeRect(0,0,W,H);

            } else {
                // 4-Cut Mode: 1:3 Ratio
                const W = 600;
                const H = 1800;
                canvas.width = W;
                canvas.height = H;

                // 1. Background Template
                const bgImg = await loadImage(selectedTemplate.bg);
                ctx.drawImage(bgImg, 0, 0, W, H);

                // 2. Photos (4 photos, 4:3 ratio each)
                // Strip width W=600. Photo width target approx 500 (padding 50 left/right)
                const pW = 480; 
                const pH = 360; // 4:3 ratio
                const gap = 30;
                const startY = 200; // Header space
                const startX = (W - pW) / 2;

                for (let i = 0; i < 4; i++) {
                    if (photos[i]) {
                        const pImg = await loadImage(photos[i]);
                        // Crop center
                        const sRatio = pImg.width / pImg.height;
                        const dRatio = pW / pH;
                        let sx, sy, sWidth, sHeight;
                        if (sRatio > dRatio) {
                            sHeight = pImg.height;
                            sWidth = sHeight * dRatio;
                            sx = (pImg.width - sWidth) / 2; sy = 0;
                        } else {
                            sWidth = pImg.width;
                            sHeight = sWidth / dRatio;
                            sx = 0; sy = (pImg.height - sHeight) / 2;
                        }
                        ctx.drawImage(pImg, sx, sy, sWidth, sHeight, startX, startY + (i * (pH + gap)), pW, pH);
                    }
                }
                
                // 3. Deco Template
                const decoImg = await loadImage(selectedTemplate.deco);
                ctx.drawImage(decoImg, 0, 0, W, H);
            }

            // Common: Draw Stickers
            ctx.font = "80px serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            stickers.forEach(s => {
                const x = (s.x / 100) * canvas.width;
                const y = (s.y / 100) * canvas.height;
                ctx.fillText(s.content, x, y);
            });

         } catch (err) {
             console.error("Composition error", err);
         }
    }

    // --- RENDER STEPS ---

    // 1. Capture View
    if (step === 'capture') {
        return (
            <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
                {/* Top Controls */}
                <div className="absolute top-4 left-4 right-4 flex justify-between z-20">
                    <button onClick={onBack} className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white">
                        <IconHome />
                    </button>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setUseTimer(!useTimer)} 
                            className={`px-4 py-2 rounded-full font-bold backdrop-blur-md ${useTimer ? 'bg-y2k-pink text-white' : 'bg-white/20 text-white/70'}`}
                        >
                            Timer: {useTimer ? 'ON' : 'OFF'}
                        </button>
                        <button 
                            onClick={() => setMode(mode === 'single' ? '4cut' : 'single')} 
                            className="px-4 py-2 bg-white text-black rounded-full font-bold shadow-lg"
                        >
                            Mode: {mode === 'single' ? 'Single' : '4-Cuts'}
                        </button>
                    </div>
                </div>

                {/* Live View */}
                <div className="relative w-full h-full max-w-lg aspect-[3/4] bg-black overflow-hidden shadow-2xl md:rounded-2xl md:h-auto md:border-4 md:border-y2k-pink">
                    <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        muted 
                        className="w-full h-full object-cover transform scale-x-[-1]" // Mirror effect, no blur
                    />
                    
                    {/* Countdown Overlay */}
                    {countdown !== null && (
                        <div className="absolute inset-0 flex items-center justify-center z-30">
                            <span className={`text-9xl font-black text-white drop-shadow-[0_0_10px_rgba(255,105,180,0.8)] ${typeof countdown === 'string' ? 'animate-ping' : ''}`}>
                                {countdown}
                            </span>
                        </div>
                    )}
                    
                    {/* Progress Dots (4-cut mode) */}
                    {mode === '4cut' && (
                        <div className="absolute right-4 top-20 flex flex-col gap-2">
                            {[0,1,2,3].map(i => (
                                <div key={i} className={`w-3 h-3 rounded-full border border-white transition-colors ${photos.length > i ? 'bg-y2k-pink' : 'bg-transparent'}`}></div>
                            ))}
                        </div>
                    )}
                </div>
                
                {/* Shutter Button */}
                {countdown === null && (
                    <div className="absolute bottom-10 md:relative md:bottom-auto md:mt-6">
                         <button onClick={handleCaptureBtn} className="w-20 h-20 bg-white rounded-full border-8 border-gray-300 flex items-center justify-center hover:bg-gray-100 active:scale-95 transition-all shadow-lg">
                            <div className="w-16 h-16 bg-red-500 rounded-full border-4 border-white"></div>
                        </button>
                    </div>
                )}
            </div>
        )
    }

    // 2. Template Select (Only for 4-Cut)
    if (step === 'template_select') {
        return (
            <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col items-center p-4 overflow-y-auto">
                <h2 className="text-2xl font-bold text-white mb-6 mt-10">Choose a Frame</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
                    {ASSETS.templates.map(t => (
                        <div key={t.id} 
                             onClick={() => { setSelectedTemplate(t); setStep('stickers'); }}
                             className="bg-white p-2 rounded-xl shadow-xl cursor-pointer hover:scale-105 transition-transform">
                            <div className="relative h-64 overflow-hidden rounded-lg border-2 border-y2k-blue bg-gray-100">
                                <img src={t.bg} className="absolute inset-0 w-full h-full object-cover" />
                                <img src={t.deco} className="absolute inset-0 w-full h-full object-cover z-10" />
                            </div>
                            <p className="text-center font-bold mt-2 text-black">{t.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    // 3. Stickers & Preview
    if (step === 'stickers') {
        return (
            <div className="fixed inset-0 bg-gray-900 flex flex-col z-50">
                {/* Canvas Container */}
                <div className="flex-1 relative overflow-hidden flex justify-center py-4 bg-gray-800" 
                     ref={containerRef}
                     onMouseMove={handleDragMove}
                     onTouchMove={handleDragMove}
                     onMouseUp={handleDragEnd}
                     onTouchEnd={handleDragEnd}>
                    
                    {/* Preview Wrapper */}
                    <div className={`relative h-full bg-white flex flex-col items-center overflow-hidden border-4 border-y2k-blue shadow-2xl ${mode === '4cut' ? 'aspect-[1/3]' : 'aspect-[4/3]'}`}>
                        
                        {/* Background Layer */}
                        {mode === '4cut' && selectedTemplate && (
                             <img src={selectedTemplate.bg} className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
                        )}

                        {/* Photo Layer */}
                        {mode === 'single' ? (
                            <img src={photos[0]} className="w-full h-full object-cover" />
                        ) : (
                            // 4-Cut Preview Layout
                            <div className="absolute inset-0 flex flex-col items-center justify-start pt-[11%] gap-[1.5%] w-full h-full">
                                {photos.map((p, i) => (
                                    <div key={i} className="w-[80%] aspect-[4/3] relative overflow-hidden">
                                        <img src={p} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Stickers Layer */}
                        {stickers.map(s => (
                            <div key={s.id}
                                 className="absolute text-5xl cursor-move select-none transform -translate-x-1/2 -translate-y-1/2 z-40 hover:scale-110 active:scale-125 transition-transform"
                                 style={{ left: `${s.x}%`, top: `${s.y}%` }}
                                 onMouseDown={(e) => handleDragStart(e, s.id)}
                                 onTouchStart={(e) => handleDragStart(e, s.id)}>
                                {s.content}
                            </div>
                        ))}

                        {/* Deco Layer */}
                        {mode === '4cut' && selectedTemplate && (
                             <img src={selectedTemplate.deco} className="absolute inset-0 w-full h-full object-cover pointer-events-none z-20" />
                        )}
                    </div>
                </div>

                {/* Tools */}
                <div className="h-auto bg-white rounded-t-3xl p-4 shadow-2xl z-30 flex flex-col">
                    <p className="text-center text-gray-500 font-bold mb-2 text-sm">ADD STICKERS</p>
                    <div className="flex overflow-x-auto gap-4 p-2 no-scrollbar mb-4">
                        {ASSETS.stickers.map((emoji, i) => (
                            <button key={i} onClick={() => addSticker(emoji)} className="text-4xl hover:scale-125 transition-transform p-2 flex-shrink-0">
                                {emoji}
                            </button>
                        ))}
                    </div>
                    <button onClick={generateResult} className="w-full bg-gradient-to-r from-y2k-pink to-y2k-purple text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform text-xl">
                        ✨ FINISH ✨
                    </button>
                </div>
            </div>
        )
    }

    // 4. Processing / Result
    return (
        <div className="min-h-screen bg-y2k-purple flex flex-col items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-2xl w-full text-center border-4 border-y2k-pink my-10">
                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-y2k-pink to-y2k-blue mb-4">
                    {step === 'processing' ? 'Developing Photos...' : 'Your Guapi Photo!'}
                </h2>
                
                <div className="flex justify-center mb-4">
                     <canvas ref={canvasRef} className={`max-w-full h-auto shadow-md ${step === 'processing' ? 'hidden' : 'block'}`} />
                     {step === 'processing' && (
                         <div className="h-64 flex items-center justify-center">
                             <div className="animate-spin rounded-full h-16 w-16 border-4 border-y2k-pink border-t-transparent"></div>
                         </div>
                     )}
                </div>

                {step === 'result' && (
                    <div className="flex gap-3 mt-4">
                         <button onClick={onBack} className="px-6 py-3 border-2 border-gray-300 text-gray-500 rounded-xl font-bold hover:bg-gray-100">
                            Home
                        </button>
                        <button onClick={() => {
                            if(canvasRef.current) {
                                const link = document.createElement('a');
                                link.download = 'guapi-photo.png';
                                link.href = canvasRef.current.toDataURL();
                                link.click();
                            }
                        }} className="flex-1 bg-black text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                            <IconDownload /> Download
                        </button>
                        <button onClick={() => setStep('capture')} className="px-6 py-3 border-2 border-black text-black rounded-xl font-bold hover:bg-gray-100 transition-colors">
                            New
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
};

// --- COMPONENT: VIDEO GRID ---
const VideoGrid = ({ onBack }: { onBack: () => void }) => {
    const [favorites, setFavorites] = useState<string[]>(() => {
        try {
            const saved = localStorage.getItem('guapi_favorites');
            return saved ? JSON.parse(saved) : [];
        } catch { return []; }
    });

    const toggleFav = (id: string) => {
        let newFavs;
        if (favorites.includes(id)) {
            newFavs = favorites.filter(f => f !== id);
        } else {
            newFavs = [...favorites, id];
        }
        setFavorites(newFavs);
        localStorage.setItem('guapi_favorites', JSON.stringify(newFavs));
    };

    return (
        <div className="w-full min-h-screen bg-y2k-blue/20 p-4">
            <div className="max-w-6xl mx-auto pb-32">
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={onBack} className="bg-white p-2 rounded-full shadow hover:scale-110 transition-transform">
                        <IconHome />
                    </button>
                    <h2 className="text-3xl font-black text-white drop-shadow-md">Story Time 📚</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ASSETS.videos.map(vid => (
                        <div key={vid.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border-4 border-transparent hover:border-y2k-pink transition-all group hover:-translate-y-1">
                            <div className="relative aspect-video bg-black">
                                <iframe 
                                    className="w-full h-full"
                                    src={`https://www.youtube.com/embed/${vid.id}`}
                                    title="YouTube video player" 
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen>
                                </iframe>
                            </div>
                            <div className="p-4 flex justify-between items-center bg-white">
                                <span className="font-bold text-gray-800 truncate pr-2">{vid.title}</span>
                                <button onClick={() => toggleFav(vid.id)} className="p-2 hover:bg-pink-100 rounded-full transition-colors">
                                    <IconHeart filled={favorites.includes(vid.id)} onClick={() => toggleFav(vid.id)}/>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// --- COMPONENT: SONG LIST ---
const SongList = ({ onBack }: { onBack: () => void }) => {
    return (
        <div className="w-full min-h-screen bg-y2k-pink/20 p-4">
            <div className="max-w-2xl mx-auto pb-32">
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={onBack} className="bg-white p-2 rounded-full shadow hover:scale-110 transition-transform">
                        <IconHome />
                    </button>
                    <h2 className="text-3xl font-black text-white drop-shadow-md">Guapi Radio 🎵</h2>
                </div>

                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl">
                    <div className="space-y-4">
                        {ASSETS.music.map((song, idx) => (
                             <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white transition-colors cursor-pointer border border-transparent hover:border-y2k-pink group">
                                <img src={song.cover} className="w-16 h-16 rounded-lg shadow-sm group-hover:scale-105 transition-transform" />
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg">{song.title}</h3>
                                    <p className="text-gray-500 text-sm">Guapi Music</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-y2k-pink group-hover:bg-y2k-pink group-hover:text-white transition-colors">
                                    <IconPlay />
                                </div>
                             </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

// --- MAIN APP ---
const App = () => {
    const [view, setView] = useState<'home' | 'camera' | 'videos' | 'songs'>('home');
    const [bgUrl, setBgUrl] = useState(ASSETS.bg.pc);

    useEffect(() => {
        const updateBg = () => setBgUrl(window.innerWidth > 768 ? ASSETS.bg.pc : ASSETS.bg.mb);
        updateBg();
        window.addEventListener('resize', updateBg);
        return () => window.removeEventListener('resize', updateBg);
    }, []);

    // View Routing
    const renderContent = () => {
        switch(view) {
            case 'camera': return <CameraBooth onBack={() => setView('home')} />;
            case 'videos': return <VideoGrid onBack={() => setView('home')} />;
            case 'songs':  return <SongList onBack={() => setView('home')} />;
            default: return (
                <div className="max-w-5xl mx-auto px-4 pt-12 pb-32">
                    {/* Hero Text */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-y2k-pink via-purple-400 to-y2k-blue drop-shadow-sm mb-4">
                            GUAPI LAND
                        </h1>
                        <p className="text-gray-600 md:text-xl font-bold bg-white/80 inline-block px-6 py-2 rounded-full backdrop-blur-sm shadow-sm">
                            Let's Play, Watch & Dance! 🚀
                        </p>
                    </div>

                    {/* 3 Big Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                        {/* Card 1: Songs */}
                        <div 
                            onClick={() => setView('songs')}
                            className="group relative h-80 bg-gradient-to-br from-pink-300 to-pink-100 rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer overflow-hidden border-4 border-white"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                                <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/></svg>
                            </div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                                <span className="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">🎵</span>
                                <h2 className="text-3xl font-black text-white drop-shadow-md">Songs</h2>
                                <p className="text-pink-600 font-bold mt-2 bg-white/60 px-4 py-1 rounded-full">Listen & Dance</p>
                            </div>
                        </div>

                        {/* Card 2: Story */}
                        <div 
                            onClick={() => setView('videos')}
                            className="group relative h-80 bg-gradient-to-br from-blue-300 to-cyan-100 rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer overflow-hidden border-4 border-white"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                                <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/></svg>
                            </div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                                <span className="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">📚</span>
                                <h2 className="text-3xl font-black text-white drop-shadow-md">Story</h2>
                                <p className="text-blue-600 font-bold mt-2 bg-white/60 px-4 py-1 rounded-full">Watch Videos</p>
                            </div>
                        </div>

                        {/* Card 3: Photo */}
                        <div 
                            onClick={() => setView('camera')}
                            className="group relative h-80 bg-gradient-to-br from-purple-300 to-indigo-100 rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer overflow-hidden border-4 border-white"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                                <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3"/></svg>
                            </div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                                <span className="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">📸</span>
                                <h2 className="text-3xl font-black text-white drop-shadow-md">Photo</h2>
                                <p className="text-purple-600 font-bold mt-2 bg-white/60 px-4 py-1 rounded-full">Take Pictures</p>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    }

    return (
        <div 
            className="min-h-screen w-full bg-cover bg-center bg-fixed overflow-y-auto no-scrollbar font-sans"
            style={{ backgroundImage: `url(${bgUrl})` }}
        >
            {renderContent()}
            
            {/* Global Music Player */}
            <MusicPlayer onOpenList={() => setView('songs')} />
        </div>
    );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
