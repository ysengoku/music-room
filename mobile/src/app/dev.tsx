import { PlusIcon } from "phosphor-react-native";
import { Redirect } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import {
  Artwork,
  Avatar,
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

const sampleImage = "https://github.com/ysengoku.png";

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

        <Divider />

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

        <Divider />

        <Section title="Display">
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Artwork size={40} />
            <Artwork size={40} icon="playlist" />
            <Artwork size={40} image={sampleImage} />
            <Artwork size={48} />
            <Artwork size={48} icon="playlist" />
            <Artwork size={48} image={sampleImage} />
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Artwork size={120} />
            <Artwork size={120} image={sampleImage} />
          </View>
          <View style={{ alignItems: "center" }}>
            <Artwork size={334} />
            <Artwork size={334} image={sampleImage} />
          </View>

          <View style={{ flexDirection: "row", gap: 8 }}>
            <Avatar size={26} username="Yuko" />
            <Avatar size={26} username="Yuko" image={sampleImage} />
            <Avatar size={40} username="Yuko" />
            <Avatar size={40} username="Yuko" image={sampleImage} />
            <Avatar size={56} username="Yuko" />
            <Avatar size={56} username="Yuko" image={sampleImage} />
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Avatar size={96} username="Yuko" />
            <Avatar size={96} username="Yuko" image={sampleImage} />
          </View>
        </Section>

        <Divider />

        <Section title="Inputs">
          <Text>Inputs</Text>
        </Section>

        <Divider />

        <Section title="Feedback">
          <Text>Feedback</Text>
        </Section>

        <Divider />

        <Section title="Composites">
          <Text>Composites</Text>
        </Section>

        <Divider />

        <Section title="Layout">
          <Divider />
          <Divider label="or" />
        </Section>

        <Divider />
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
