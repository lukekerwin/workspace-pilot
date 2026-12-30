import type { MessageId, ProjectId, ThreadId } from "@t3tools/contracts/baseSchemas";
import type { ModelSelection } from "@t3tools/contracts/modelSelection";
import type { StartThreadTurnInput } from "./operations/commands.ts";

export function onboardingTurn(input: {
  readonly projectId: ProjectId;
  readonly threadId: ThreadId;
  readonly messageId: MessageId;
  readonly modelSelection: ModelSelection;
  readonly createdAt: string;
}): StartThreadTurnInput {
  const { projectId, threadId, messageId, modelSelection, createdAt } = input;
  const settings = {
    modelSelection,
    runtimeMode: "approval-required",
    interactionMode: "default",
  } as const;
  return {
    ...settings,
    threadId,
    createdAt,
    message: { messageId, role: "user", text: "/t3-onboarding", attachments: [] },
    bootstrap: {
      createThread: {
        ...settings,
        projectId,
        title: "/t3-onboarding",
        branch: null,
        worktreePath: null,
        createdAt,
      },
    },
  };
}
