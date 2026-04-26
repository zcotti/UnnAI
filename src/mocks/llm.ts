const mockAnswers = [
  "Я пока работаю в демо-режиме, но могу показать, как будет выглядеть ответ unnAI. Когда подключите модель, этот текст заменится реальной генерацией.",
  "Принял вопрос. В будущем здесь будет ответ вашей нейронки, а сейчас я возвращаю мок, чтобы можно было проверить интерфейс диалога.",
  "Это тестовый ответ unnAI. Фронтенд уже может отправлять сообщение, ждать ответ и отображать историю чата.",
  "Хороший запрос. Сейчас я имитирую LLM: задержка, состояние загрузки и готовый ответ уже работают на стороне интерфейса.",
];

function pickAnswer(message: string) {
  const normalizedMessage = message.toLowerCase();

  if (normalizedMessage.includes("привет")) {
    return "Привет! Я мок-версия unnAI. Можешь написать любой вопрос, и я покажу, как будет выглядеть диалог с нейронкой.";
  }

  if (normalizedMessage.includes("мат") || normalizedMessage.includes("алгеб")) {
    return "Похоже на учебный вопрос. В реальной версии unnAI сможет разобрать условие, объяснить шаги решения и дать итоговый ответ.";
  }

  const answerIndex = message.length % mockAnswers.length;
  return mockAnswers[answerIndex];
}

export async function getMockLlmAnswer(message: string) {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return pickAnswer(message);
}
