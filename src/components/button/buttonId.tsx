import { TouchableOpacity } from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";

import { useRouter } from "expo-router";

const router = useRouter();

export function ButtonId() {
  return (
    <TouchableOpacity onPress={() => {router.back()}} className="mr-2 mt-2 size-5">
        <ChevronLeftIcon size={28} color="#fff" />
    </TouchableOpacity>
  );
};
