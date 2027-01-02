import RNSlider from "@react-native-community/slider";

import { useTheme } from "@/theme";

export default function Slider({
  label,
  value,
  onValueChange,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  const theme = useTheme();

  return (
    <RNSlider
      value={value}
      onValueChange={onValueChange}
      minimumValue={min}
      maximumValue={max}
      step={step}
      minimumTrackTintColor={theme.colors.brand}
      maximumTrackTintColor={theme.colors.borderControl}
      thumbTintColor={theme.colors.brand}
      accessibilityLabel={label}
    />
  );
}
