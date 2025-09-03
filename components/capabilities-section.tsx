"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Cog, Lightbulb } from "lucide-react"
import Image from "next/image"

export function CapabilitiesSection() {
  const capabilities = [
    {
      icon: Award,
      title: "品质保证",
      titleEn: "Quality Assurance",
      description: "严格的质量控制体系，确保每一件产品都达到国际标准",
      descriptionEn: "Strict quality control system ensuring every product meets international standards",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5560.JPG-9GvbIJVshSjPMOJZcPBCar9ifHPCJd.jpeg", // Professional showroom
    },
    {
      icon: Cog,
      title: "自动化生产",
      titleEn: "Automated Production",
      description: "现代化自动生产线，数据驱动的时控系统提升效率",
      descriptionEn: "Modern automated production lines with data-driven timing systems for enhanced efficiency",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image_20250902121050_404_1.jpg-M8Qk4ho5hiugWcMM4BDpUNCmEkgNGk.jpeg", // Production line with hanging system
    },
    {
      icon: Lightbulb,
      title: "研发创新",
      titleEn: "R&D Innovation",
      description: "广州白云区专业研发中心，持续推动服装设计与技术创新",
      descriptionEn:
        "Professional R&D center in Guangzhou Baiyun District, continuously driving innovation in garment design and technology",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image_20250902121052_405_1.jpg-tluGVWTWMTSNEgrU5d4sv3bYDeTQGx.jpeg", // Factory floor with glass partitions
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">核心优势</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            凭借先进的生产设备、严格的质量管理和持续的技术创新，为客户提供卓越的产品和服务
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {capabilities.map((capability, index) => {
            const Icon = capability.icon
            return (
              <motion.div key={capability.title} variants={itemVariants}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={capability.image || "/placeholder.svg"}
                      alt={capability.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="p-2 bg-primary/90 rounded-full w-fit">
                        <Icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl">{capability.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">{capability.titleEn}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center leading-relaxed">{capability.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
