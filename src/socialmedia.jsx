import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

function SocialMedia() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => {
      setShowWelcome(false)
      setTimeout(() => setShowContent(true), 900)
    }, 2000)

    return () => clearTimeout(t1)
  }, [])

  // 🚀 fly animation
  const fly = (x, y, delay = 0) => ({
    hidden: {
      opacity: 0,
      x,
      y,
      scale: 0.3,
      rotate: -25,
      filter: "blur(10px)"
    },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12,
        delay
      }
    }
  })

  // 🌌 AURORA BACKGROUND
  function Aurora() {
    return (
      <div className="absolute inset-0 overflow-hidden">

        {/* 💚 GREEN */}
        <div className="absolute w-[600px] h-[600px] bg-green-400 opacity-20 blur-[120px] rounded-full animate-pulse"
          style={{ top: "10%", left: "10%" }}
        />

        {/* 💙 BLUE */}
        <div className="absolute w-[700px] h-[700px] bg-cyan-400 opacity-20 blur-[140px] rounded-full animate-pulse"
          style={{ top: "40%", left: "50%" }}
        />

        {/* 💜 PURPLE */}
        <div className="absolute w-[600px] h-[600px] bg-purple-500 opacity-20 blur-[130px] rounded-full animate-pulse"
          style={{ top: "70%", left: "20%" }}
        />

        {/* 🌊 MOVING LAYER */}
        <div className="absolute inset-0 animate-[spin_80s_linear_infinite] opacity-10">
          <div className="w-full h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500 blur-3xl" />
        </div>

      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 overflow-hidden relative">

      {/* 🌌 AURORA BACKGROUND */}
      <Aurora />

      {/* 🌟 WELCOME SCREEN */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.3, opacity: 1 }}
            exit={{ scale: 0, opacity: 0, rotate: 180 }}
            transition={{ duration: 1 }}
            className="absolute text-center z-10"
          >
            <h1 className="text-6xl font-bold text-cyan-300 drop-shadow-[0_0_50px_#22d3ee] animate-pulse">
              Assalomu alaykum
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚀 CONTENT */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center text-center z-10"
          >

            {/* 👤 PROFILE */}
            <motion.img
              src="assets/image.png"
              alt="profile"
              variants={fly(0, -200)}
              initial="hidden"
              animate="show"
              className="w-72 h-72 rounded-full border-4 border-cyan-400 shadow-[0_0_60px_#22d3ee]"
            />

            {/* NAME */}
            <motion.h1
              variants={fly(-200, 0, 0.2)}
              initial="hidden"
              animate="show"
              className="text-[45px] font-bold text-cyan-300 mt-4"
            >
              Karimov Abrorbek
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              variants={fly(200, 0, 0.3)}
              initial="hidden"
              animate="show"
              className="text-gray-300 mt-2"
            >
              Men Fullstack Developer 🚀
            </motion.p>

            {/* TITLE */}
            <motion.h2
              variants={fly(0, 200, 0.4)}
              initial="hidden"
              animate="show"
              className="mt-8 text-xl font-bold"
            >
              Men bilan bog‘lanish
            </motion.h2>

            {/* 🔗 LINKS */}
            <div className="flex gap-4 mt-6 flex-wrap justify-center">

              {[
                {
                  name: "Instagram",
                  link: "https://instagram.com/abrorcoder",
                  color: "from-pink-500 to-purple-500",
                  dir: [-200, -100]
                },
                {
                  name: "YouTube",
                  link: "https://youtube.com/@abrorbekkarimov1",
                  color: "bg-red-600",
                  dir: [200, -100]
                },
                {
                  name: "Email",
                  link: "mailto:abrorjonk9@gmail.com",
                  color: "bg-blue-500",
                  dir: [-200, 100]
                },
                {
                  name: "Telegram",
                  link: "https://t.me/ka0o9",
                  color: "bg-sky-500",
                  dir: [200, 100]
                },
                {
                  name: "GitHub",
                  link: "https://github.com/Abrorbek-on",
                  color: "bg-gray-700",
                  dir: [0, 200]
                }
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.link}
                  target="_blank"
                  variants={fly(item.dir[0], item.dir[1], 0.5 + i * 0.15)}
                  initial="hidden"
                  animate="show"
                  whileHover={{
                    scale: 1.25,
                    rotate: 3,
                    boxShadow: "0px 0px 40px #22d3ee"
                  }}
                  whileTap={{ scale: 0.9 }}
                  className={`px-5 py-2 rounded-xl text-white shadow-lg bg-gradient-to-r ${item.color}`}
                >
                  {item.name}
                </motion.a>
              ))}

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default SocialMedia