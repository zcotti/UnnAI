export type LlmMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmClient = {
  complete(messages: LlmMessage[]): Promise<string>;
};
