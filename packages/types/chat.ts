import { Message } from "./message";
import { User } from "./user";

export interface Chat {
  id: string;
  name?: string; // group chat name, null for 1-1
  isGroup: boolean;
  participants: User[];
  messages: Message[];
  createdAt: Date;
}
