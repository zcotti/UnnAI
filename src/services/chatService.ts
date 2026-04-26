import { getMockLlmAnswer } from "../mocks";

export async function sendChatMessage(message: string) {
  return getMockLlmAnswer(message);
}
