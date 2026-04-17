import { TaskList } from "@/types/TaskList";
import { Box } from "../ui/box";
import { Pressable } from "../ui/pressable";
import { Progress, ProgressFilledTrack } from "../ui/progress";
import { Text } from "../ui/text";

const TaskListCard: React.FC<{ item: TaskList }> = ({ item }) => {
  return (
    <Pressable className="p-4 border border-gray-300 rounded-sm">
      <Text className="text-lg font-semibold"> {item.title}</Text>
      <Text className="text-gray-500 text-sm mb-2"> {item.subtitle}</Text>
      <Box className="mb-3">
        <Progress value={item.percentage} size="md">
          <ProgressFilledTrack />
        </Progress>
        <Text className="text-xs text-gray-500 mt-1">{item.percentage} % completed</Text>
      </Box>
    </Pressable>
  );
};

export default TaskListCard;
