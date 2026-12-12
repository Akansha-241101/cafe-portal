export type Contact = {
  id: number;
  name: string;
  number: string;
};

export type Message = {
  type: "success" | "error";
  text: string;
} | null;