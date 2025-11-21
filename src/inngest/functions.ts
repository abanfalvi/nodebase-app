import prisma from "@/lib/db";
import { inngest } from "./client";
import * as Sentry from "@sentry/nextjs";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import {createOpenAI} from "@ai-sdk/openai";
import {createAnthropic} from "@ai-sdk/anthropic";

const google = createGoogleGenerativeAI();
const openai = createOpenAI();
const anthropic = createAnthropic();

export const execute = inngest.createFunction(
  { id: "execute-ai" },
  { event: "execute/ai" },
  async ({ event, step }) => {
    Sentry.logger.info('User triggered test log', { log_source: 'sentry_test' })

    const {steps: geminiSteps} = await step.ai.wrap("gemini-generate-text", generateText, {
      model: google("gemini-2.5-flash"),
      system: "You are a helpful assistant.",
      prompt: "Tell a joke",
      experimental_telemetry: {
        isEnabled: true,
        recordInputs: true,
        recordOutputs: true,
      },
    });

    const {steps: openaiSteps} = await step.ai.wrap("openai-generate-text", generateText, {
      model: openai("gpt-4o"),
      system: "You are a helpful assistant.",
      prompt: "Tell a joke",
      experimental_telemetry: {
        isEnabled: true,
        recordInputs: true,
        recordOutputs: true,
      },
    });
    
    const {steps: anthropicSteps} = await step.ai.wrap("anthropic-generate-text", generateText, {
      model: anthropic("claude-3-haiku-20240307"),
      system: "You are a helpful assistant.",
      prompt: "Tell a joke",
      experimental_telemetry: {
        isEnabled: true,
        recordInputs: true,
        recordOutputs: true,
      },
    });
    return {
      geminiSteps,
      openaiSteps,
      anthropicSteps,
    };
  },
);