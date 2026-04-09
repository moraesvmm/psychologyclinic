"use client"

import { motion } from "framer-motion"
import { User, Users, MessageCircle, Heart } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: User,
      title: "Psicoterapia Individual",
      description: "Atendimento individualizado em um ambiente seguro e acolhedor para explorar suas questões emocionais."
    },
    {
      icon: Users,
      title: "Atendimento para Adultos",
      description: "Acompanhamento psicológico para adultos enfrentando desafios emocionais e buscando autoconhecimento."
    },
    {
      icon: MessageCircle,
      title: "Atendimento para Adolescentes",
      description: "Suporte psicoterapêutico para adolescentes em fase de desenvolvimento e descobertas."
    },
    {
      icon: Heart,
      title: "Orientação Emocional",
      description: "Espaço de escuta e orientação para momentos de dificuldade e transição emocional."
    }
  ]

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-primary-600">
            Serviços
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 font-serif">
            Atendimentos Oferecidos
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Ofereço diferentes modalidades de atendimento para atender às suas necessidades específicas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-gradient-to-br from-primary-50 to-sage-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-500"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
