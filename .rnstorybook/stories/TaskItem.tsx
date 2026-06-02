import { StyleSheet, Text, View } from "react-native";

export interface TaskItemProps {
  text: string;
  completed?: boolean;
}

export const TaskItem = ({ text, completed = false }: TaskItemProps) => {
  return (
    <View style={styles.container}>
      <View style={[styles.checkbox, completed && styles.checkboxDone]}>
        {completed && <Text style={styles.check}>✓</Text>}
      </View>
      <Text style={[styles.text, completed && styles.textDone]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    backgroundColor: "#f0f4ff",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#6366f1",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: "#6366f1",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    backgroundColor: "#6366f1",
    borderColor: "#6366f1",
  },
  check: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "700",
  },
  text: {
    fontSize: 15,
    color: "#1e1b4b",
  },
  textDone: {
    textDecorationLine: "line-through",
    color: "#a5b4fc",
  },
});
