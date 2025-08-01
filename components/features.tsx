import { MonitorCogIcon, Activity, ChartNoAxesCombinedIcon, Zap } from "lucide-react"

const features = [
  {
    name: "Desarrollo de Software a Medida",
    description: "Creamos aplicaciones y sistemas únicos desde cero, justo lo que necesitas para tu negocio y objetivos.",
    icon: MonitorCogIcon,
  },
  {
    name: "Optimización e Integración de Sistemas",
    description: "Conectamos tus plataformas existentes. La información fluye sin obstáculos, mejorando tu eficiencia operativa.",
    icon: Zap,
  },
  {
    name: "Mantenimiento y Soporte Continuo",
    description: "Tu software siempre a punto: soporte, corrección de errores y actualizaciones constantes para su rendimiento óptimo.",
    icon: Activity,
  },
  {
    name: "Consultoría Estratégica y Transformación Digital",
    description: "Tu socio tecnológico. Te guiamos para aprovechar nuevas oportunidades y optimizar tu camino digital.",
    icon: ChartNoAxesCombinedIcon,
  },
]

export default function Features() {
  return (
    <section className="container space-y-16 py-24 md:py-32">
      <div className="mx-auto max-w-[58rem] text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">Soluciones de Vanguardia</h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          Descubre cómo Infinite Systems puede transformar tu negocio con nuestras tecnologías innovadoras.
        </p>
      </div>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
        {features.map((feature) => (
          <div key={feature.name} className="relative overflow-hidden rounded-lg border bg-background p-8">
            <div className="flex items-center gap-6">
              <feature.icon className="h-8 w-8" />
              <h3 className="font-bold">{feature.name}</h3>
            </div>
            <p className="mt-4 text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
