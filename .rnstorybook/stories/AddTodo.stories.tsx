import type { Meta, StoryObj } from "@storybook/react-native";

import { fn } from "storybook/test";

import { AddTodo } from "./AddTodo";

const meta = {
  title: "Example/AddTodo",
  component: AddTodo,
  args: { onAdd: fn() },
} satisfies Meta<typeof AddTodo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Normal: Story = {
  args: {
    placeholder: "Nueva tarea...",
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Nueva tarea...",
    disabled: true,
  },
};
