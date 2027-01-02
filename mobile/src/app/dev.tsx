import { PlusIcon } from "phosphor-react-native";
import { Redirect } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import {
  Artwork,
  Avatar,
  Button,
  CheckboxRow,
  Chip,
  CodeField,
  ConfirmDialog,
  DateTimeField,
  Divider,
  EventRow,
  FilterButton,
  FilterTabs,
  FriendTile,
  HorizontalList,
  InvitationCard,
  InvitationRow,
  LargeTitleHeader,
  LiveBadge,
  NavBar,
  Notice,
  PasswordChecklist,
  PasswordField,
  PlayButton,
  PlaylistCard,
  PlaylistRow,
  ResendButton,
  Screen,
  SearchField,
  SectionHeader,
  SegmentedControl,
  Slider,
  SortButton,
  StatusText,
  Switch,
  Tag,
  TextField,
  TrackRow,
  UserRow,
  VoteButton,
} from "@/components";
import { space, typography, useTheme } from "@/theme";
import VisibilityControl from "@/features/profile/VisibilityControl";
import type { ProfileVisibility } from "@/types";

const sampleImage = "https://github.com/ysengoku.png";

const sampleFriends = [
  { id: "1", username: "mika" },
  { id: "2", username: "noa", image: sampleImage },
  { id: "3", username: "rio" },
  { id: "4", username: "tom" },
  { id: "5", username: "a_very_long_username" },
  { id: "6", username: "sam" },
];

const samplePlaylists = [
  { id: "1", name: "Sunday Chill", image: sampleImage, trackCount: 12 },
  { id: "2", name: "Focus", trackCount: 8 },
  { id: "3", name: "A playlist with a very long name", trackCount: 1 },
  { id: "4", name: "Workout", image: sampleImage, trackCount: 24 },
  { id: "5", name: "Late Night", trackCount: 0 },
];

const liveStart = new Date(Date.now() - 60 * 60 * 1000);
const liveEnd = new Date(Date.now() + 3 * 60 * 60 * 1000);

// Dev only: a showcase of the shared components. Not reachable in production builds.
export default function DevScreen() {
  if (!__DEV__) {
    return <Redirect href="/" />;
  }
  return <ComponentsShowcase />;
}

function ComponentsShowcase() {
  const theme = useTheme();

  const [playing, setPlaying] = useState(false);
  const [resendAt, setResendAt] = useState(() => new Date(Date.now() + 5 * 1000));
  const [voted, setVoted] = useState(false);
  const [inList, setInList] = useState(false);
  const [dialog, setDialog] = useState<"destructive" | "primary" | null>(null);
  const [bio, setBio] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [keyword, setKeyword] = useState("");
  const [date, setDate] = useState(() => new Date());
  const [whoCanVote, setWhoCanVote] = useState<"everyone" | "invited">("everyone");
  const [visibility, setVisibility] = useState("friends");
  const [profileVisibility, setProfileVisibility] = useState<ProfileVisibility>("friends");
  const [limitVoting, setLimitVoting] = useState(false);
  const [checked, setChecked] = useState(false);
  const [filter, setFilter] = useState<"all" | "public" | "mine" | "invited">("all");
  const [sort, setSort] = useState<"recent" | "soonest">("recent");
  const [radius, setRadius] = useState(200);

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
          <ResendButton
            availableAt={resendAt}
            onResend={() => setResendAt(new Date(Date.now() + 65 * 1000))}
            message="Didn't get it?"
          />
          <ResendButton
            availableAt={resendAt}
            onResend={() => setResendAt(new Date(Date.now() + 65 * 1000))}
          />
          <VoteButton voted={voted} voteCount={12} onPress={() => setVoted(!voted)} />
        </Section>

        <Divider />

        <Section title="Composites">
          <Text>Composites</Text>
        </Section>

        <Divider />

        <Section title="Display">
          <Subsection title="Artwork">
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
              <Artwork size={334} image={sampleImage} />
            </View>
          </Subsection>

          <Subsection title="Avatar">
            <View style={{ flexDirection: "row", gap: 8 }}>
              <Avatar size={26} username="Alice" />
              <Avatar size={26} username="Alice" image={sampleImage} />
              <Avatar size={40} username="Alice" />
              <Avatar size={40} username="Alice" image={sampleImage} />
              <Avatar size={56} username="Alice" />
              <Avatar size={56} username="Alice" image={sampleImage} />
            </View>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <Avatar size={96} username="Alice" />
              <Avatar size={96} username="Alice" image={sampleImage} />
            </View>
          </Subsection>

          <Subsection title="Chip, Tag, Live Badge">
            <View style={{ flexDirection: "row", gap: 8 }}>
              <Chip label="House" onRemove={() => {}} />
              <Tag label="Jazz" />
              <LiveBadge />
            </View>
          </Subsection>

          <Subsection title="Event row">
            <EventRow
              name="Friday Rooftop"
              schedule={{
                start: liveStart,
                end: liveEnd,
                place: "Rooftop, Paris",
              }}
              host="alex"
              visibility="public"
              isLive
              onPress={() => {}}
            />
            <EventRow
              name="Beach Sunset"
              schedule={{
                start: new Date(2027, 0, 9, 17, 0),
                end: new Date(2027, 0, 9, 22, 0),
                place: "Marseille",
              }}
              host="mika"
              visibility="private"
              isLive={false}
              onPress={() => {}}
            />
            <EventRow
              name="Office Party with a very very long name"
              host="very_very_looooooong_username"
              visibility="public"
              isLive={false}
              onPress={() => {}}
            />
          </Subsection>

          <Subsection title="Friend Tile">
            <View style={{ flexDirection: "row", gap: 8 }}>
              <FriendTile username="Alice" image={sampleImage} onPress={() => {}} />
              <FriendTile username="Alice" onPress={() => {}} />
            </View>
          </Subsection>

          <Subsection title="Invitation row">
            <InvitationRow
              invitation={{ kind: "event", start: new Date(2027, 6, 30) }}
              name="Office Party"
              host="Alice"
              onAccept={() => {}}
              onDecline={() => {}}
            />
            <InvitationRow
              invitation={{ kind: "playlist" }}
              name="Sunday Chill"
              host="Alice"
              onAccept={() => {}}
              onDecline={() => {}}
            />
          </Subsection>

          <Subsection title="Playlist card">
            <View style={{ flexDirection: "row", gap: 8 }}>
              <PlaylistCard
                name="Sunday chill"
                image={sampleImage}
                trackCount={5}
                onPress={() => {}}
              />
              <PlaylistCard name="Christmas" trackCount={15} onPress={() => {}} />
            </View>
          </Subsection>

          <Subsection title="Playlist row">
            <PlaylistRow
              name="Sunday Chill"
              image={sampleImage}
              trackCount={8}
              owner="Alice"
              visibility="public"
              onPress={() => {}}
            />
          </Subsection>

          <Subsection title="Track row">
            <TrackRow
              name="Holocene"
              artist="Bon Iver"
              image={sampleImage}
              trailing={{
                kind: "vote",
                voted: voted,
                voteCount: 12,
                onPress: () => setVoted(!voted),
              }}
            />
            <TrackRow
              name="Nightcall"
              artist="Kavinsky"
              highlighted
              trailing={{ kind: "edit", onRemove: () => {}, onDragStart: () => {} }}
            />
            <TrackRow
              name="Get Lucky"
              artist="Daft Punk"
              trailing={{ kind: "add", inList: inList, onAdd: () => setInList(true) }}
            />
            <TrackRow
              name="Around the World"
              artist="Daft Punk"
              trailing={{ kind: "add", inList: true, onAdd: () => {} }}
            />
            <TrackRow
              name="Harder, Better, Faster, Stronger (a very long title)"
              artist="Daft Punk"
            />
          </Subsection>

          <Subsection title="User row">
            <UserRow
              username="Alice"
              image={sampleImage}
              trailing={{ kind: "link", onPress: () => {} }}
            />
            <UserRow
              username="Rio"
              trailing={{ kind: "request", onAccept: () => {}, onDecline: () => {} }}
            />
            <UserRow
              username="Tom"
              subtitle="Request sent"
              trailing={{ kind: "sent", onCancel: () => {} }}
            />
            <UserRow username="Milo" trailing={{ kind: "invite", onInvite: () => {} }} />
            <UserRow username="Mika" trailing={{ kind: "status", status: "Collaborator" }} />
            <UserRow
              username="very_very_looooooong_username"
              trailing={{ kind: "remove", onRemove: () => {} }}
            />
          </Subsection>
        </Section>

        <Divider />

        <Section title="Feedback">
          <Text>Feedback</Text>
          <Subsection title="Confirm Dialog">
            <Button
              label="Open destructive"
              variant="outline"
              size={36}
              onPress={() => setDialog("destructive")}
            />
            <Button
              label="Open primary"
              variant="outline"
              size={36}
              onPress={() => setDialog("primary")}
            />
            <ConfirmDialog
              title="Discard changes?"
              message="You have unsaved changes to your profile."
              cancel={{ label: "Keep editing", onCancel: () => setDialog(null) }}
              confirm={{
                label: "Discard",
                variant: "destructive",
                onConfirm: () => setDialog(null),
              }}
              visible={dialog === "destructive"}
            />
            <ConfirmDialog
              title="Make this playlist public?"
              message="Anyone can find it and listen to it."
              cancel={{ label: "Cancel", onCancel: () => setDialog(null) }}
              confirm={{
                label: "Make public",
                variant: "primary",
                onConfirm: () => setDialog(null),
              }}
              visible={dialog === "primary"}
            />
          </Subsection>

          <Subsection title="Invitation card">
            <InvitationCard inviter="Alice" kind="event" onAccept={() => {}} onDecline={() => {}} />
            <InvitationCard
              inviter="Alice"
              kind="playlist"
              onAccept={() => {}}
              onDecline={() => {}}
            />
          </Subsection>

          <Subsection title="Notice">
            <Notice notice={{ kind: "error", lead: "Incorrect email or password." }} />
            <Notice
              notice={{
                kind: "warning",
                lead: "You cannot vote here.",
                explanation: "Votes count only within 200m of the venue, 20:00 - 02:00.",
              }}
            />
            <Notice notice={{ kind: "info", lead: "View only. You cannot edit this playlist." }} />
          </Subsection>

          <Subsection title="Status text">
            <StatusText message="12 results" live />
            <StatusText message="Loading more…" live />
            <StatusText message="No events yet." />
            <StatusText variant="success" message="Available" />
          </Subsection>
        </Section>

        <Divider />

        <Section title="Inputs">
          <Text>Inputs</Text>
          <Subsection title="Text field">
            <TextField label="Email" placeholder="email@example.com" onChangeText={() => {}} />
            <TextField
              label="Email"
              value="alice@example.com"
              placeholder="email@example.com"
              error="Invalid email"
              onChangeText={() => {}}
            />
            <TextField
              label="Bio"
              placeholder="About you"
              value={bio}
              onChangeText={setBio}
              multiline
              maxLength={160}
            />
          </Subsection>

          <Subsection title="Password field">
            <PasswordField
              label="Password"
              value={password}
              onChangeText={setPassword}
              autoComplete="current-password"
            />
            <PasswordField
              label="New password"
              value="short"
              onChangeText={() => {}}
              autoComplete="new-password"
              error="Use at least 8 characters"
            />
          </Subsection>

          <Subsection title="Password checklist">
            <PasswordChecklist
              rules={[
                { label: "At least 8 characters", met: true },
                { label: "Doesn't include your username or email", met: true },
                { label: "Not easy to guess", met: true },
              ]}
            />
            <PasswordChecklist
              rules={[
                { label: "At least 8 characters", met: true },
                { label: "Doesn't include your username or email", met: false },
                {
                  label: "Not easy to guess",
                  met: false,
                  hint: "This is similar to a commonly used password.",
                },
              ]}
            />
          </Subsection>

          <Subsection title="Code field">
            <CodeField value={code} onChangeText={setCode} />
            <CodeField value="123456" onChangeText={() => {}} error="Incorrect code" />
          </Subsection>

          <Subsection title="Search field">
            <SearchField
              value={keyword}
              placeholder="Search users by username"
              onChangeText={setKeyword}
            />
          </Subsection>

          <Subsection title="Segmented control">
            <SegmentedControl
              label="Who can vote"
              segments={[
                { value: "everyone", label: "Everyone" },
                { value: "invited", label: "Invited only" },
              ]}
              selected={whoCanVote}
              onChange={setWhoCanVote}
            />
            <SegmentedControl
              label="Visible to"
              segments={[
                { value: "public", label: "Public" },
                { value: "friends", label: "Friends only" },
                { value: "private", label: "Private" },
              ]}
              selected={visibility}
              onChange={setVisibility}
            />
          </Subsection>

          <Subsection title="Visibility control">
            <VisibilityControl
              field="Bio"
              selected={profileVisibility}
              onChange={setProfileVisibility}
            />
          </Subsection>

          <Subsection title="Switch">
            <Switch
              label="Limit voting to a place and time"
              value={limitVoting}
              onValueChange={setLimitVoting}
            />
            <Switch
              label="A very long label that wraps onto a second line to check the layout"
              value={true}
              onValueChange={() => {}}
            />
          </Subsection>

          <Subsection title="Filter tabs & Sort button">
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: theme.colors.borderSubtle,
              }}
            >
              <FilterTabs
                options={[
                  { value: "all", label: "All" },
                  { value: "public", label: "Public" },
                  { value: "mine", label: "Mine" },
                  { value: "invited", label: "Invited" },
                ]}
                selected={filter}
                onChange={setFilter}
              />
              <SortButton
                options={[
                  { value: "recent", label: "Recent" },
                  { value: "soonest", label: "Starting soon" },
                ]}
                selected={sort}
                onChange={setSort}
              />
            </View>
          </Subsection>

          <Subsection title="Filter button">
            <View style={{ flexDirection: "row", gap: 16 }}>
              <FilterButton label="Genre" onPress={() => {}} />
              <FilterButton label="Genre" count={2} onPress={() => {}} />
            </View>
          </Subsection>

          <Subsection title="Checkbox row">
            <CheckboxRow label="Blues" checked={checked} onValueChange={setChecked} />
          </Subsection>

          <Subsection title="Slider">
            <Slider
              label="Radius"
              value={radius}
              onValueChange={setRadius}
              min={50}
              max={1000}
              step={50}
            />
            <Text style={{ color: theme.colors.textSecondary }}>{radius} m</Text>
          </Subsection>

          <Subsection title="DateTime field">
            <DateTimeField label="Start" date={date} onChange={setDate} />
          </Subsection>
        </Section>

        <Divider />

        <Section title="Layout">
          <Divider />
          <Divider label="or" />

          <Subsection title="HorizontalList">
            <View style={{ marginHorizontal: -space[4], marginVertical: space[1] }}>
              <HorizontalList
                data={sampleFriends}
                keyExtractor={(friend) => friend.id}
                renderItem={(friend) => (
                  <FriendTile username={friend.username} image={friend.image} onPress={() => {}} />
                )}
              />
            </View>
            <View style={{ marginHorizontal: -space[4], marginVertical: space[1] }}>
              <HorizontalList
                data={samplePlaylists}
                keyExtractor={(playlist) => playlist.id}
                renderItem={(playlist) => (
                  <PlaylistCard
                    name={playlist.name}
                    image={playlist.image}
                    trackCount={playlist.trackCount}
                    onPress={() => {}}
                  />
                )}
              />
            </View>
          </Subsection>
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

function Subsection({ title, children }: { title: string; children: React.ReactNode }) {
  const theme = useTheme();

  return (
    <View style={styles.subsection}>
      <Text style={[typography.footnote, { color: theme.colors.textSecondary }]}>{title}</Text>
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
  subsection: {
    gap: space[2],
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space[4],
  },
});
