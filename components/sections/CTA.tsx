"use client"

import { motion } from "framer-motion"
import { MessageCircle, Heart } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-primary-600 to-primary-700">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <Heart className="w-16 h-16 mx-auto text-white/80" />
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight font-serif">
              Estamos Aqui Para Acolher Você
            </h2>
            
            <p className="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              Se você está passando por um momento difícil ou busca autoconhecimento, estou disponível para escutar você com respeito e profissionalismo.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-8"
            >
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-10 py-5 bg-white text-primary-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg text-lg"
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                Agendar Atendimento
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
