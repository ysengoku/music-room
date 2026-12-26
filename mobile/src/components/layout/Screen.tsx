import { ScrollView, StyleSheet, View } from "react-native";

import GlowBackground from "./GlowBackground";
import MiniPlayer from "../composites/MiniPlayer";
import { ScreenHeaderContext, useScreenPadding } from "@/hooks/useScreenPadding";
import { useTheme } from "@/theme";

type ScreenProps = {
  children: React.ReactNode;
  /** Fixed top bar, such as NavBar. It doesn't scroll; the top safe-area padding goes above it. */
  header?: React.ReactNode;
  /** Shows the MiniPlayer under the content. It doesn't scroll. */
  miniPlayer?: boolean;
} & (
  | {
      /** Glow at the top of place screens. Not with `list`: put it in ListHeader. */
      glow?: boolean;
      /** The whole screen scrolls (ScrollView). */
      scroll?: boolean;
      list?: false;
    }
  | {
      /** The child is a FlatList or SectionList that scrolls by itself. Use ListHeader and useScreenPadding. */
      list: true;
      glow?: never;
      scroll?: never;
    }
);

export default function Screen({ children, glow, scroll, list, header, miniPlayer }: ScreenProps) {
  const theme = useTheme();
  const { paddingTop, paddingBottom } = useScreenPadding();
  const Container = scroll ? ScrollView : View;

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.bgPage }]}>
      {header && <View style={{ paddingTop }}>{header}</View>}
      <ScreenHeaderContext.Provider value={header !== undefined}>
        <Container style={styles.container}>
          {glow && <GlowBackground />}
          <View
            style={[
              styles.content,
              !list && { paddingTop: header ? 0 : paddingTop, paddingBottom },
            ]}
          >
            {children}
          </View>
        </Container>
      </ScreenHeaderContext.Provider>
      {miniPlayer && <MiniPlayer />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
