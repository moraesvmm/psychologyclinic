"use client"

import { motion } from "framer-motion"
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react"

export default function Location() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-primary-50 to-sage-50">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-primary-600">
            Localização e Atendimento
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 font-serif">
            Onde Estamos
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Atendimento presencial e online para sua comodidade.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
          >
            <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3">Endereço</h3>
            <p className="text-gray-600">
              Rua das Flores, 123<br />
              Centro - São Paulo/SP
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
          >
            <Clock className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3">Horários</h3>
            <p className="text-gray-600">
              Segunda a Sexta<br />
              9h às 18h
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
          >
            <Phone className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3">Telefone</h3>
            <p className="text-gray-600">
              (11) 99999-9999<br />
              WhatsApp disponível
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
          >
            <MessageCircle className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3">Online</h3>
            <p className="text-gray-600">
              Atendimento online<br />
              Disponível também
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
