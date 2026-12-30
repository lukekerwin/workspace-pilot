import type { OrchestrationV2ConversationMessage } from "@t3tools/contracts/orchestrationV2";
import { withProviderCommand, type ServerProvider } from "@t3tools/contracts/server";
import { maskMarkdownFrontmatter } from "@t3tools/shared/markdownFrontmatter";
import { rawAsset } from "../rawAsset.ts";

export const onboardingCommand = {
  name: "t3-onboarding",
  description: "Set up projects and working preferences with a guided interview.",
};

export function withOnboardingCommand(providers: readonly ServerProvider[]) {
  return providers.map((provider) => withProviderCommand(provider, onboardingCommand));
}

const invocation = `/${onboardingCommand.name}`;

export function expandOnboardingCommand(message: OrchestrationV2ConversationMessage) {
  if (
    message.role !== "user" ||
    message.createdBy !== "user" ||
    (message.creationSource !== "web" && message.creationSource !== "mobile") ||
    message.scheduledTaskId !== undefined ||
    message.attachments.length > 0
  )
    return message;

  const text = message.text.trimStart();
  if (!text.startsWith(invocation)) return message;
  const tail = text.slice(invocation.length);
  if (tail && !/^\s/.test(tail)) return message;
  const skill = maskMarkdownFrontmatter(rawAsset("skills/t3-onboarding/SKILL.md")).trim();
  const details = tail.trim();
  return { ...message, text: details ? `${skill}\n\nOwner's request:\n${details}` : skill };
}
