import {
  Haptics,
  ImpactStyle,
} from "@capacitor/haptics";

export function useVibracion() {
  async function vibrarInicio() {
    await Haptics.impact({
      style:
        ImpactStyle.Medium,
    });
  }

  return {
    vibrarInicio,
  };
}