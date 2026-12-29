import { FlatList, StyleSheet } from "react-native";

import { space } from "@/theme";

export default function HorizontalList<T>({
  data,
  renderItem,
  keyExtractor,
}: {
  data: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
}) {
  return (
    <FlatList
      horizontal
      data={data.slice(0, 10)}
      renderItem={({ item }) => renderItem(item)}
      keyExtractor={keyExtractor}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: space[4],
    gap: space[3],
  },
});
