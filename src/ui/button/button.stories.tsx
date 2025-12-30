import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { Button } from "./button";

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Button",
  },
};

export const WithText: Story = {
  args: {
    children: "Click me",
  },
};

export const WithLongText: Story = {
  args: {
    children: "This is a button with longer text content",
  },
};
