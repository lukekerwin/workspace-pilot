import type { SidebarTab } from "@t3tools/contracts/settings";
import {
  isSameOrInsideProjectPath,
  normalizeProjectPathForComparison,
  normalizeProjectPathForDispatch,
} from "@t3tools/shared/path";

/** Build a settings preview from selected server folders. An empty selection leaves tabs off. */
export function createQueueTabs(selectedFolders: readonly string[]): readonly SidebarTab[] {
  const roots = new Map<string, string>();
  for (const folder of selectedFolders) {
    const path = normalizeProjectPathForDispatch(folder);
    if (path) roots.set(normalizeProjectPathForComparison(path), path);
  }
  if (!roots.size) return [];
  const folders = [...roots.values()];
  return [
    { id: "builds", name: "Builds", folders, pickOnly: true },
    { id: "issues", name: "Issues", folders, pickOnly: false },
    { id: "communication", name: "Communication", folders: [], pickOnly: false },
  ];
}

function expandTabFolder(folder: string, homeDirectory: string | undefined): string | null {
  const trimmed = folder.trim();
  if (trimmed === "") return null;
  if (trimmed === "~" || trimmed.startsWith("~/")) {
    return homeDirectory ? `${homeDirectory}${trimmed.slice(1)}` : null;
  }
  return trimmed;
}

export interface ProjectTabs {
  /** Where the project's threads go unless a thread picks another tab. */
  readonly homeTabId: string;
  /** Tabs a thread in this project can pick, in tab order; more than one shows the picker. */
  readonly choiceTabIds: ReadonlyArray<string>;
}

/**
 * A project's home tab is its override, else the first non-pick-only tab whose folders hold
 * it, else the last tab. Its choices are its home plus every tab whose folders hold it.
 */
export function resolveProjectTabs(input: {
  readonly tabs: ReadonlyArray<SidebarTab>;
  readonly overrides: Readonly<Record<string, string>>;
  /** Group key and member `${environmentId}:${projectId}` keys; the first valid override wins. */
  readonly projectKeys: ReadonlyArray<string>;
  readonly workspaceRoot: string;
  readonly homeDirectory: string | undefined;
}): ProjectTabs | null {
  const { tabs } = input;
  const lastTab = tabs.at(-1);
  if (!lastTab) return null;
  const matching = tabs.filter((tab) =>
    tab.folders.some((folder) => {
      const root = expandTabFolder(folder, input.homeDirectory);
      return root !== null && isSameOrInsideProjectPath(root, input.workspaceRoot);
    }),
  );
  const override = input.projectKeys
    .map((key) => input.overrides[key])
    .find((tabId) => tabId !== undefined && tabs.some((tab) => tab.id === tabId));
  const homeTabId = override ?? matching.find((tab) => !tab.pickOnly)?.id ?? lastTab.id;
  const choices = new Set([...matching.map((tab) => tab.id), homeTabId]);
  return { homeTabId, choiceTabIds: tabs.map((tab) => tab.id).filter((id) => choices.has(id)) };
}
