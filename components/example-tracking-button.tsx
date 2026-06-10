"use client"

import { useTracking } from "@/contexts/TrackingContext"
import { Button } from "@/components/ui/button"

export function ExampleTrackingButton() {
  const { trackStep } = useTracking()

  const handleButtonClick = () => {
    // Track this step when user clicks
    trackStep(1, "Você tem mais energia e vitalidade?", "Sim")

    // Continue with your button logic
    console.log("Button clicked and tracked!")
  }

  return <Button onClick={handleButtonClick}>Continuar</Button>
}
