export interface TreeNode {
  name: string;
  /** Full path from the root, used as a stable key. */
  path: string;
  children: TreeNode[];
}

/**
 * Turns paths such as "src/app/page.tsx" into a tree for display. Folders come before files,
 * and both keep the order they first appear in.
 */
export function fileTree(paths: readonly string[]): TreeNode[] {
  const root: TreeNode[] = [];
  for (const path of paths) {
    let level = root;
    const parts = path.split("/").filter(Boolean);
    parts.forEach((name, index) => {
      const nodePath = parts.slice(0, index + 1).join("/");
      let node = level.find((item) => item.name === name);
      if (!node) {
        node = { name, path: nodePath, children: [] };
        level.push(node);
      }
      level = node.children;
    });
  }
  const sort = (nodes: TreeNode[]): TreeNode[] =>
    [...nodes.filter((node) => node.children.length > 0), ...nodes.filter((node) => node.children.length === 0)].map(
      (node) => ({ ...node, children: sort(node.children) }),
    );
  return sort(root);
}
