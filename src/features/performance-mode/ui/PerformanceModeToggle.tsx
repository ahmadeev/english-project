import { Button } from '../../../shared/ui/Button/Button.tsx'
import { usePerformanceMode } from '../model/PerformanceModeContext.tsx'

export function PerformanceModeToggle() {
  const { isPerformanceMode, togglePerformanceMode } = usePerformanceMode()

  return (
    <Button onClick={togglePerformanceMode} size="sm" variant="outline">
      {isPerformanceMode ? 'Performance mode: on' : 'Performance mode: off'}
    </Button>
  )
}
