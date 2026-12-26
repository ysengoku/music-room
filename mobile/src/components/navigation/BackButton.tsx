import { CaretLeftIcon } from "phosphor-react-native";
import { useRouter } from "expo-router";

import IconButton from "../buttons/IconButton";

export default function BackButton() {
  const router = useRouter();
  return <IconButton icon={CaretLeftIcon} label="Back" onPress={() => router.back()} />;
}
