"use client"

import { motion } from "framer-motion"
import { Brain, Cloud, Heart, Lightbulb } from "lucide-react"

export default function WhoIsItFor() {
  const situations = [
    {
      icon: Brain,
      title: "Ansiedade",
      description: "Sentimentos de preocupação excessiva e tensão que afetam o dia a dia."
    },
    {
      icon: Cloud,
      title: "Estresse",
      description: "Sobrecarga emocional e dificuldade em lidar com pressões do cotidiano."
    },
    {
      icon: Lightbulb,
      title: "Autoconhecimento",
      description: "Desejo de compreender melhor a si mesmo e suas emoções."
    },
    {
      icon: Heart,
      title: "Dificuldades Emocionais",
      description: "Momentos de transição, perdas ou desafios relacionais."
    }
  ]

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-sage-50 to-primary-50">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-primary-600">
            Para Quem é o Atendimento
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 font-serif">
            Situações Comuns
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            O atendimento é indicado para pessoas que passam por diferentes desafios emocionais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {situations.map((situation, index) => (
            <motion.div
              key={situation.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <situation.icon className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {situation.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {situation.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-gray-600 max-w-2xl mx-auto italic"
        >
          Importante: A psicoterapia não substitui tratamento médico. Em caso de emergência, procure atendimento hospitalar.
        </motion.p>
      </div>
    </section>
  )
}
