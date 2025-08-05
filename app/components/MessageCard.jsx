"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Gift, Heart, Sparkles, Star, Crown, Cake, ArrowRight, RotateCcw } from "lucide-react"
import confetti from "canvas-confetti"
import Image from "next/image"


export default function MessageCard({ onNext }) {
    const [showRedPacket, setShowRedPacket] = useState(false)
    const [messages, setMessages] = useState([])
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0)

    const messageData = [
        {
            id: 1,
            text: "🎉 Happy Birthday, Madam Jii! 🎉\n\nYour special day deserves all the love and joy in the world. You bring so much happiness to everyone around you!",
            color: "from-pink-400 to-rose-500",
            borderColor: "border-pink-300",
            icon: Heart,
            bgPattern: "bg-gradient-to-br from-pink-50 to-rose-100"
        },
        {
            id: 2,
            text: "✨ Wishing you endless smiles! ✨\n\nMay this new year of your life be filled with beautiful moments, wonderful surprises, and all your dreams coming true!",
            color: "from-purple-400 to-indigo-500",
            borderColor: "border-purple-300",
            icon: Sparkles,
            bgPattern: "bg-gradient-to-br from-purple-50 to-indigo-100"
        },
        {
            id: 3,
            text: "🌟 You're absolutely amazing! 🌟\n\nThank you for being such an incredible person. Your kindness, wisdom, and beautiful spirit inspire everyone who knows you!",
            color: "from-yellow-400 to-orange-500",
            borderColor: "border-yellow-300",
            icon: Star,
            bgPattern: "bg-gradient-to-br from-yellow-50 to-orange-100"
        },
        {
            id: 4,
            text: "👑 You deserve the world! 👑\n\nOn your birthday, I want you to know how special you are. May this year bring you everything your heart desires and more!",
            color: "from-emerald-400 to-teal-500",
            borderColor: "border-emerald-300",
            icon: Crown,
            bgPattern: "bg-gradient-to-br from-emerald-50 to-teal-100"
        }
    ]

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowRedPacket(true)
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    const handleRedPacketClick = () => {
        if (currentMessageIndex < messageData.length) {
            const newMessage = messageData[currentMessageIndex]
            setMessages(prev => [newMessage, ...prev]) // Add new message to the top
            setCurrentMessageIndex(prev => prev + 1)

            confetti({
                particleCount: 30,
                spread: 60,
                origin: { y: 0.8 },
                colors: ["#ff69b4", "#ff1493", "#9370db", "#ffd700", "#ff6347"],
            })

            if (currentMessageIndex + 1 >= messageData.length) {
                setShowRedPacket(false)
            }
        }
    }

    const handleReplay = () => {
        setMessages([])
        setCurrentMessageIndex(0)
        setShowRedPacket(true)
    }

    const RedPacket = () => (
        <motion.div
            className="fixed bottom-[5vh] left-1/2 transform -translate-x-1/2 cursor-pointer z-50"
            initial={{ y: 200, opacity: 0, scale: 0.5 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 200, opacity: 0, scale: 0.5 }}
            transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                duration: 0.8
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRedPacketClick}
        >
            <div className="relative w-[20vw] h-[15vh] max-w-[160px] max-h-[112px]">
                {/* Envelope body */}
                <div className="absolute inset-0 bg-red-600 rounded-lg shadow-2xl border-2 border-red-700" />

                {/* Envelope flap */}
                <div className="absolute  top-0 left-0 w-full h-1/2 bg-red-700 origin-top transform-gpu"
                    style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                />

                {/* Golden decorative pattern */}
                <div className="absolute inset-2 border-2 border-yellow-400 rounded-md flex items-center justify-center">
                    <Gift className="w-[5vw] h-[5vw] max-w-[40px] max-h-[40px] text-yellow-400" />
                </div>

                {/* Shine effect */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                />

                {/* Click instruction */}
                <motion.div
                    className="absolute -bottom-[5vh] left-1/2 transform -translate-x-1/2 text-cyan-400 dark:text-cyan-200 text-[2.5vw] md:text-sm font-semibold whitespace-nowrap"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    Click to open!
                </motion.div>
            </div>
        </motion.div>
    )

    return (
        <motion.div
            className="min-h-screen flex flex-col items-center justify-center p-[2vh] relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.3, 0.6, 0.3],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    >
                        {i % 3 === 0 ? (
                            <Heart className="w-[2vw] h-[2vw] max-w-[16px] max-h-[16px] text-pink-300" />
                        ) : i % 3 === 1 ? (
                            <Sparkles className="w-[2vw] h-[2vw] max-w-[16px] max-h-[16px] text-purple-300" />
                        ) : (
                            <Star className="w-[2vw] h-[2vw] max-w-[16px] max-h-[16px] text-yellow-300" />
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Header */}
            <motion.div
                className="text-center mt-[5vh] mb-[3vh] relative z-10"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                <motion.div
                    className="mb-[2vh]"
                    animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    <div className="flex justify-center items-center">
  <Image
    src="/cakes.png"
    alt="Cake"
    width={128}
    height={128}
    className="block"
  />
</div>


                    {/* <Cake className="w-16 h-16 text-cyan-400 mx-auto"  /> */}
                    
                </motion.div>

                <h1 className="text-[6vw] md:text-6xl py-[1vh] md:py-2 font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-cyan-400 to-cyan-600 mb-[1vh]">
                    Birthday Messages
                </h1>
                <p className="text-[3vw] md:text-lg text-cyan-400 dark:text-cyan-200">Special wishes just for you! 💌</p>
            </motion.div>

            {/* Message Cards Container */}
            <div className="relative w-[90vw] max-w-2xl mx-auto min-h-[50vh] flex items-center justify-center mb-[10vh]">
                <AnimatePresence>
                    {messages.length === 0 && currentMessageIndex < messageData.length && (
                        <motion.div
                            className="text-center cyan-400 dark:text-cyan-200 text-[3vw] md:text-lg"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            Click the red packet below to reveal your messages! 🎁
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Stacked Message Cards */}
                <div className="relative w-full h-[60vh] max-h-[500px]">
                    <AnimatePresence>
                        {messages.map((message, index) => {
                            const IconComponent = message.icon
                            const zIndex = messages.length - index
                            const offset = index * 1.5 // Stacking offset in vh

                            return (
                                <motion.div
                                    key={message.id}
                                    className={`absolute w-[90vw] max-w-[600px] rounded-2xl shadow-2xl border-2 ${message.borderColor} ${message.bgPattern} p-[3vw] md:p-8`}
                                    style={{
                                        zIndex: zIndex,
                                        top: `${offset}vh`,
                                        left: `${offset / 2}vw`, // Slight horizontal offset
                                        right: `-${offset / 2}vw`,
                                        bottom: `-${offset}vh`,
                                    }}
                                    initial={{ 
                                        scale: 0.8, 
                                        opacity: 0, 
                                        y: 100,
                                        rotateX: -90 
                                    }}
                                    animate={{ 
                                        scale: 1, 
                                        opacity: 1, 
                                        y: 0,
                                        rotateX: 0 
                                    }}
                                    exit={{ opacity: 0, y: -100, scale: 0.8 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 15,
                                        duration: 0.6
                                    }}
                                >
                                    {/* Card Header */}
                                    <div className="flex items-center justify-center mb-[2vh]">
                                        <motion.div
                                            className={`w-[10vw] h-[10vw] max-w-[64px] max-h-[64px] bg-gradient-to-r ${message.color} rounded-full flex items-center justify-center shadow-lg`}
                                            animate={{
                                                rotate: [0, 10, -10, 0],
                                                scale: [1, 1.1, 1],
                                            }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            <IconComponent className="w-[5vw] h-[5vw] max-w-[32px] max-h-[32px] text-white" />
                                        </motion.div>
                                    </div>

                                    {/* Message Text */}
                                    <div className="text-center">
                                        <motion.p
                                            className="text-gray-700 text-[3.5vw] md:text-xl leading-relaxed whitespace-pre-line"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            {message.text}
                                        </motion.p>
                                    </div>

                                    {/* Decorative corners */}
                                    <div className="absolute top-[2vh] left-[2vw]">
                                        <Sparkles className="w-[3vw] h-[3vw] max-w-[24px] max-h-[24px] text-yellow-500" />
                                    </div>
                                    <div className="absolute top-[2vh] right-[2vw]">
                                        <Heart className="w-[3vw] h-[3vw] max-w-[24px] max-h-[24px] text-rose-500 fill-current" />
                                    </div>
                                    <div className="absolute bottom-[2vh] left-[2vw]">
                                        <Heart className="w-[3vw] h-[3vw] max-w-[24px] max-h-[24px] text-pink-500 fill-current" />
                                    </div>
                                    <div className="absolute bottom-[2vh] right-[2vw]">
                                        <Star className="w-[3vw] h-[3vw] max-w-[24px] max-h-[24px] text-purple-500" />
                                    </div>
                                </motion.div>
                            )
                        })}
                    </AnimatePresence>
                </div>
            </div>

            {/* Red Packet */}
            <AnimatePresence>
                {showRedPacket && currentMessageIndex < messageData.length && (
                    <RedPacket />
                )}
            </AnimatePresence>

            {/* Buttons (shown when all messages are revealed) */}
            <AnimatePresence>
                {currentMessageIndex >= messageData.length && (
                    <motion.div
                        className="fixed bottom-[2vh] left-1/2 transform -translate-x-1/2 z-50 flex space-x-[2vw]"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        transition={{ delay: 1 }}
                    >
                        <button
                            onClick={handleReplay}
                            className="bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-600 hover:from-indigo-600 hover:via-blue-600 hover:to-cyan-600 text-white text-[2.5vw] md:text-lg px-[3vw] py-[1.5vh] rounded-full shadow-xl border-2 border-white/70 transition-all duration-300 hover:scale-105"
                        >
                            <motion.div className="flex items-center space-x-[1vw]" whileTap={{ scale: 0.95 }}>
                                <RotateCcw className="w-[2.5vw] h-[2.5vw] max-w-[20px] max-h-[20px]" />
                                <span>Replay Cards</span>
                            </motion.div>
                        </button>
                        <button
                            onClick={onNext}
                            className="bg-gradient-to-r from-cyan-600 via-blue-500 to-indigo-500 hover:from-cyan-700 hover:via-blue-600 hover:to-indigo-600 text-white text-[2.5vw] md:text-lg px-[3vw] py-[1.5vh] rounded-full shadow-xl border-2 border-white/70 transition-all duration-300 hover:scale-105"
                        >
                            <motion.div className="flex items-center space-x-[1vw]" whileTap={{ scale: 0.95 }}>
                                <span>Last Message</span>
                                <ArrowRight className="w-[2.5vw] h-[2.5vw] max-w-[20px] max-h-[20px]" />
                            </motion.div>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}



