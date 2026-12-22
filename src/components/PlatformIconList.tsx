import type { Platform } from "@/services/catalog";

import { HStack, Icon, Text } from "@chakra-ui/react";
import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
} from "react-icons/fa";
import {MdPhoneIphone} from "react-icons/md"
import {SiNintendo} from "react-icons/si"
import {BsGlobe} from "react-icons/bs"
import type { IconType } from "react-icons";
interface Props {
  platforms: Platform[];
}
const PlatformIconList = ({ platforms }: Props) => {
    const iconMap : {[key:string]: IconType} ={
        pc: FaWindows,
        playstation: FaPlaystation,
        xbox: FaXbox,
        mac: FaApple,
        ios: MdPhoneIphone,
        android: FaAndroid,
        linux: FaLinux,
        nintendo: SiNintendo,
        web: BsGlobe,
    }
  return (
    <HStack marginY={1} flexWrap="wrap">
      {platforms.map((platform) => (
        iconMap[platform.slug]
          ? <Icon key={platform.id} as={iconMap[platform.slug]} role="img" aria-label={platform.name} color="fg.muted" boxSize={5} />
          : <Text key={platform.id} fontSize="xs">{platform.name}</Text>
      ))}
    </HStack>
  );
};

export default PlatformIconList;
