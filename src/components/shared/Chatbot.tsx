'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Minimize2, Send, Maximize2, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false)
    const [isMinimized, setIsMinimized] = useState(false)
    const [isMaximized, setIsMaximized] = useState(false)
    const [input, setInput] = useState('')
    const messagesEndRef = useRef<HTMLDivElement>(null)
    
    const { messages, sendMessage, status } = useChat({
        transport: new DefaultChatTransport({
            api: '/api/chat',
        }),
        onError: (error: Error) => {
            console.error('Chat error:', error)
        }
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (input.trim() && status === 'ready') {
            sendMessage({ text: input })
            setInput('')
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value)
    }

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages])

    const toggleChat = () => {
        setIsOpen(!isOpen);
        if (isOpen) {
            // Reset states when closing
            setIsMaximized(false);
            setIsMinimized(false);
        }
    }

    return (
        <>
            {/* Floating Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={toggleChat}
                    aria-label="KI-Chat öffnen"
                    className="fixed bottom-6 right-6 z-[60] bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] p-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.35)] hover:shadow-[0_6px_20px_rgba(232,160,32,0.45)] transition-all"
                >
                    <MessageCircle className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-amber"></span>
                    </span>
                </motion.button>
            )}

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop for Maximized State */}
                        {isMaximized && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsMaximized(false)}
                                className="fixed inset-0 z-[55] bg-black/20 backdrop-blur-sm"
                            />
                        )}
                        
                        <motion.div
                            initial={{ opacity: 0, y: isMaximized ? 0 : 50, scale: 0.9 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                ...(isMinimized ? { height: 'auto', width: '300px' } : {})
                            }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className={`fixed z-[60] bg-white border border-[rgba(15,40,80,0.08)] shadow-2xl overflow-hidden text-sm flex flex-col font-sans transition-all ease-in-out ${
                                isMaximized
                                ? 'top-[5vh] left-[5vw] right-[5vw] bottom-[5vh] sm:top-10 sm:left-10 sm:right-10 sm:bottom-10 md:left-1/2 md:-translate-x-1/2 md:w-[900px] md:h-[85vh] rounded-[0.5rem]'
                                : `bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-[0.5rem] min-w-[280px] sm:min-w-[300px] min-h-[300px] max-w-[calc(100vw-2rem)] sm:max-w-[100vw] max-h-[calc(100vh-2rem)] sm:max-h-[100vh] ${!isMinimized ? 'sm:resize w-[calc(100vw-2rem)] sm:w-[380px] h-[60vh] sm:h-[550px]' : ''}`
                            }`}
                        >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-navy cursor-default">
                            <div className="flex items-center gap-2 text-white">
                                <Zap className="w-4 h-4 fill-amber text-amber" />
                                <span className="font-bold tracking-wider text-sm whitespace-nowrap">Sol-Energy24 KI-Assistent</span>
                            </div>
                            <div className="flex items-center gap-1 text-white/70">
                                {!isMaximized && (
                                    <button onClick={() => setIsMinimized(!isMinimized)} className="p-1 hover:bg-white/10 rounded-[0.25rem] transition-colors" title={isMinimized ? "Vergrößern" : "Minimieren"}>
                                        {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                                    </button>
                                )}
                                {!isMinimized && (
                                    <button onClick={() => setIsMaximized(!isMaximized)} className="p-1 hover:bg-white/10 rounded-[0.25rem] transition-colors" title={isMaximized ? "Verkleinern" : "Popup Modus"}>
                                        {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                                    </button>
                                )}
                                <button onClick={toggleChat} className="p-1 hover:bg-white/10 rounded-[0.25rem] transition-colors" title="Schließen">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        {!isMinimized && (
                            <>
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-pearl/40">
                                    {messages.length === 0 && (
                                        <div className="text-muted-foreground text-center mt-10">
                                            <p className="mb-2 font-semibold">Willkommen bei Sol-Energy24</p>
                                            <p>
                                                Du schreibst hier mit einer <strong>KI</strong>, nicht mit einem
                                                Mitarbeiter. Sie beantwortet Fragen zu Photovoltaik, Wärmepumpe und
                                                Klimatechnik.
                                            </p>
                                            <p className="mt-2">
                                                Persönlich erreichst du Daniel Rempe unter{' '}
                                                <a href="tel:+4921338688820" className="underline underline-offset-4">
                                                    +49 (0) 2133 / 8688820
                                                </a>.
                                            </p>
                                        </div>
                                    )}

                                    {messages.map((m) => (
                                        <div
                                            key={m.id}
                                            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-[85%] p-3 rounded-[0.5rem] shadow-sm ${m.role === 'user'
                                                    ? 'bg-amber text-[#1a2332] rounded-br-sm'
                                                    : 'bg-pearl text-navy border border-[rgba(15,40,80,0.08)] rounded-bl-sm'
                                                    }`}
                                            >
                                                {m.role === 'assistant' && <span className="text-xs text-muted-foreground block mb-1 font-semibold">KI-Assistent</span>}
                                                <div className="leading-relaxed whitespace-pre-wrap">
                                                    {m.parts?.map((part, index) => 
                                                        part.type === 'text' ? <span key={index}>{part.text}</span> : null
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    
                                    {status === 'submitted' && (
                                        <div className="flex justify-start">
                                            <div className="max-w-[85%] p-3 rounded-[0.5rem] rounded-bl-sm bg-pearl text-navy border border-[rgba(15,40,80,0.08)] shadow-sm">
                                                <span className="text-xs text-muted-foreground block mb-2 font-semibold">KI-Assistent</span>
                                                <div className="flex space-x-1.5 items-center h-2 mb-1 px-1">
                                                    <div className="w-1.5 h-1.5 bg-amber rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                                    <div className="w-1.5 h-1.5 bg-amber rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                                    <div className="w-1.5 h-1.5 bg-amber rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input Area */}
                                <form onSubmit={handleSubmit} className="p-3 border-t border-[rgba(15,40,80,0.08)] bg-white mt-auto">
                                    <div className="flex gap-2 items-center bg-pearl/50 rounded-[0.5rem] border border-[rgba(15,40,80,0.08)] p-1 pr-1.5 focus-within:ring-1 focus-within:ring-amber focus-within:border-amber transition-all">
                                        <input
                                            value={input}
                                            onChange={handleInputChange}
                                            placeholder="Deine Frage …"
                                            className="flex-1 bg-transparent border-none outline-none px-3 text-foreground placeholder:text-muted-foreground"
                                        />
                                        <Button
                                            type="submit"
                                            size="icon"
                                            variant="ghost"
                                            disabled={!input || status !== 'ready'}
                                            className="h-8 w-8 text-amber hover:text-amber hover:bg-amber/10 rounded-[0.25rem] shrink-0"
                                        >
                                            <Send className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </form>
                            </>
                        )}
                    </motion.div>
                    </>
                )}
            </AnimatePresence>

            <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(150, 150, 150, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(150, 150, 150, 0.4);
        }
      `}</style>
        </>
    )
}
