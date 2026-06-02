import { useLocalSearchParams } from "expo-router";
import { ListFormScreen } from "@/components/ListFormScreen";

export default function EditListScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ListFormScreen mode="edit" listId={id} />;
}
