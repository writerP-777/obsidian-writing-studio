import { mergeSections } from './sectionEdit';
import type { MergeOptions } from './sectionEdit';

// The file steps of "Merge with next section", behind a narrow seam so the
// failure paths can be tested without a vault. The order is fixed: write the
// merged text first, trash the second file after. Trashing first would lose
// the second section's text when "Deleted files" is set to permanent delete
// and the write then fails.
export interface MergeIO {
  readFirst(): Promise<string>;
  readSecond(): Promise<string>;
  writeFirst(text: string): Promise<void>;
  // Puts `original` back only if the first file still reads `expected`, as
  // one atomic read-modify-write. Resolves to true when the file now reads
  // `original`.
  restoreFirst(expected: string, original: string): Promise<boolean>;
  // Obsidian's trash step. Only an explicit `false` means "not trashed":
  // older Obsidian versions resolve with no value on success.
  trashSecond(): Promise<unknown>;
  // Whether the second file is still on disk.
  secondExists(): Promise<boolean>;
}

export type MergeOutcome =
  // The first file holds both texts and the second file is gone.
  | { kind: 'merged'; error?: unknown }
  // The trash step failed; the first file is back to its earlier text.
  | { kind: 'undone'; error?: unknown }
  // The trash step failed and the first file had changed since the merge,
  // so it was left alone: the second section's text is in both files.
  | { kind: 'doubled'; error?: unknown };

export async function runMerge(io: MergeIO, opts: MergeOptions = {}): Promise<MergeOutcome> {
  const original = await io.readFirst();
  const merged = mergeSections(original, await io.readSecond(), opts);
  await io.writeFirst(merged);

  let failed: boolean;
  let error: unknown;
  try {
    failed = (await io.trashSecond()) === false;
  } catch (e) {
    failed = true;
    error = e;
  }

  // A step that reported failure after the file was in fact removed is a
  // finished merge: undoing it would throw the second section's text away.
  if (!failed || !(await io.secondExists())) return { kind: 'merged', error };

  const restored = await io.restoreFirst(merged, original);
  return { kind: restored ? 'undone' : 'doubled', error };
}
