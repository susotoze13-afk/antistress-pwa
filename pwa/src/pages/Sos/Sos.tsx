import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { fetchTechniques, recommendTechnique, type SosStateType, type Technique } from '@/api/sos.api'
import SosDiagnostic from './SosDiagnostic'
import SosTechnique from './SosTechnique'

export default function Sos() {
  const navigate = useNavigate()
  const [technique, setTechnique] = useState<Technique | null>(null)
  const [complete, setComplete] = useState(false)

  const { data: techniques = [] } = useQuery({
    queryKey: ['techniques'],
    queryFn: fetchTechniques,
    staleTime: Infinity,
  })

  const handleDiagnosticComplete = (state: SosStateType, intensity: number) => {
    const t = recommendTechnique(state, intensity, techniques)
    if (t) setTechnique(t)
  }

  const handleComplete = () => setComplete(true)

  if (complete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-6">
        <span className="text-6xl">✅</span>
        <h2 className="text-xl font-bold text-text-primary">Отлично!</h2>
        <p className="text-text-secondary text-center">Ты сделал шаг к спокойствию.</p>
        <button type="button" onClick={() => navigate({ to: '/' })}
          className="px-8 py-3 rounded-full bg-primary text-white font-semibold">
          На главную
        </button>
      </div>
    )
  }

  if (technique) {
    return <SosTechnique technique={technique} onComplete={handleComplete} />
  }

  return <SosDiagnostic onComplete={handleDiagnosticComplete} />
}
