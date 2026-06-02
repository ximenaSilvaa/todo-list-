import type { Meta, StoryObj } from "@storybook/react-native";

import { TaskItem } from "./TaskItem";

const meta = {
  title: "Example/TaskItem",
  component: TaskItem,
} satisfies Meta<typeof TaskItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: "Buy milk",
    completed: false,
  },
};

export const Completed: Story = {
  args: {
    text: "Buy milk",
    completed: true,
  },
};
