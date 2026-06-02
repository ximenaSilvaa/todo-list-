import { StyleSheet, Text, View } from "react-native";

import { TaskItem } from "./TaskItem";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface TaskListProps {
  tasks: Task[];
}

export const TaskList = ({ tasks }: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No tasks yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {tasks.map((task) => (
        <TaskItem key={task.id} text={task.text} completed={task.completed} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  empty: {
    padding: 24,
    alignItems: "center",
    backgroundColor: "#f0f4ff",
    borderRadius: 8,
  },
  emptyText: {
    fontSize: 15,
    color: "#6366f1",
  },
});
