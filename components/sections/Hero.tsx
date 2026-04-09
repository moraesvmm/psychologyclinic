"use client"

import { motion } from "framer-motion"
import { MessageCircle, Heart } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-50 via-white to-sage-50 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-sage-200 rounded-full blur-3xl opacity-30" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block"
            >
              <span className="text-sm font-medium tracking-widest uppercase text-primary-700">
                Consultório de Psicologia
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight font-serif"
            >
              Um Espaço Seguro
              <span className="block text-primary-600">Para Cuidar de Você</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-xl"
            >
              Ofereço um ambiente acolhedor e ético para o seu processo de psicoterapia. Com escuta atenta e profissional, estamos juntos nessa jornada de autoconhecimento.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Agendar Atendimento
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:border-primary-600 hover:text-primary-600 transition-all duration-300"
              >
                Conhecer o Consultório
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center gap-6 pt-8 border-t border-gray-200"
            >
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary-600" />
                <span className="text-sm text-gray-600">Atendimento Humanizado</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary-600" />
                <span className="text-sm text-gray-600">Sigilo Garantido</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary-600" />
                <span className="text-sm text-gray-600">Ética Profissional</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&h=1000&fit=crop"
                alt="Ambiente acolhedor do consultório"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-gray-100"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Ambiente Seguro</div>
                  <div className="text-sm text-gray-600">Sem julgamentos</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
