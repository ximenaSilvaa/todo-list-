import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

import { Button } from "./Button";

export interface AddTodoProps {
  placeholder?: string;
  disabled?: boolean;
  onAdd?: (value: string) => void;
}

export const AddTodo = ({
  placeholder = "Nueva tarea...",
  disabled = false,
  onAdd,
}: AddTodoProps) => {
  const [value, setValue] = useState("");

  const isEmpty = value.trim().length === 0;

  return (
    <View style={[styles.container, disabled && styles.containerDisabled]}>
      <TextInput
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        style={[styles.input, disabled && styles.inputDisabled]}
        returnKeyType="done"
        editable={!disabled}
      />
      <Button variant="primary" label="Añadir" disabled={disabled} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    backgroundColor: "#f9fafb",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  containerDisabled: {
    opacity: 0.6,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#111827",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  inputDisabled: {
    backgroundColor: "#f3f4f6",
  },
});
