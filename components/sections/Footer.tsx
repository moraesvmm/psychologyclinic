"use client"

import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-2">Dra. Maria Silva</h3>
            <p className="text-gray-400">Psicóloga Clínica - CRP 06/12345</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-2"
          >
            <p className="text-gray-400">WhatsApp: (11) 99999-9999</p>
            <p className="text-gray-400">São Paulo - SP</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="border-t border-gray-800 pt-8"
          >
            <p className="text-gray-400 text-sm">
              © 2024 Dra. Maria Silva - Psicologia Clínica. Todos os direitos reservados.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
