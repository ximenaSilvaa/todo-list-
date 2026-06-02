import type { Meta, StoryObj } from "@storybook/react-native";

import { View } from "react-native";

import { TaskList } from "./TaskList";

const meta = {
  title: "Example/TaskList",
  component: TaskList,
  decorators: [
    (Story) => (
      <View style={{ padding: 16 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof TaskList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithTasks: Story = {
  args: {
    tasks: [
      { id: "1", text: "Buy milk", completed: false },
      { id: "2", text: "Call the doctor", completed: true },
      { id: "3", text: "Go to the gym", completed: false },
    ],
  },
};

export const Empty: Story = {
  args: {
    tasks: [],
  },
};
