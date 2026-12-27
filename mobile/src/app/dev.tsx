import { PlusIcon } from "phosphor-react-native";
import { Redirect } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import {
  Button,
  Divider,
  LargeTitleHeader,
  NavBar,
  PlayButton,
  Screen,
  SectionHeader,
  VoteButton,
} from "@/components";
import { space, typography, useTheme } from "@/theme";

// Dev only: a showcase of the shared components. Not reachable in production builds.
export default function DevScreen() {
  if (!__DEV__) {
    return <Redirect href="/" />;
  }
  return <ComponentsShowcase />;
}

function ComponentsShowcase() {
  const [playing, setPlaying] = useState(false);
  const [voted, setVoted] = useState(false);

  return (
    <Screen scroll header={<NavBar title="Components" />}>
      <View style={styles.content}>
        <Section title="Buttons">
          <Button label="Primary" variant="primary" size={48} onPress={() => {}} />
          <Button label="Outline" variant="outline" size={44} onPress={() => {}} />
          <Button label="Text" variant="text" size={40} onPress={() => {}} />
          <Button label="Destructive" variant="destructive" size={36} onPress={() => {}} />
          <Button label="Disabled" disabled onPress={() => {}} />
          <View style={styles.row}>
            <PlayButton size={72} playing={playing} onPress={() => setPlaying(!playing)} />
            <PlayButton size={44} playing={playing} onPress={() => setPlaying(!playing)} />
          </View>
          <VoteButton voted={voted} voteCount={12} onPress={() => setVoted(!voted)} />
        </Section>

        <Section title="Layout">
          <Divider />
          <Divider label="or" />
        </Section>

        <Section title="Navigation">
          <LargeTitleHeader title="Large Title Header" />
          <LargeTitleHeader
            title="Large Title"
            action={<Button size={36} label="Create" onPress={() => {}} icon={PlusIcon} />}
          />
          <SectionHeader label="Section Header" />
          <SectionHeader label="Section Header" onSeeAll={() => {}} />
          <SectionHeader label="Section Header" caption="Caption" />
        </Section>
      </View>
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[typography.title3, { color: theme.colors.textPrimary }]}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: space[4],
    gap: space[8],
  },
  section: {
    gap: space[4],
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space[4],
  },
});
