import { MusicNotesIcon, PlaylistIcon } from "phosphor-react-native";
import { Image } from "react-native";

import Tile from "../primitives/Tile";
import type { TileSize } from "../primitives/Tile";

type ArtworkIcon = "musicNote" | "playlist";

export default function Artwork({
  size,
  label,
  image,
  icon,
}: {
  size: TileSize;
  label?: string;
  image?: string;
  icon?: ArtworkIcon;
}) {
  const IconElement = icon === "playlist" ? PlaylistIcon : MusicNotesIcon;

  return (
    <Tile size={size} label={label} icon={IconElement}>
      {!!image && (
        <Image source={{ uri: image }} style={{ width: size, height: size }} resizeMode="cover" />
      )}
    </Tile>
  );
}
