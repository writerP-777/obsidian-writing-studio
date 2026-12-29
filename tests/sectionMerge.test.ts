import { runMerge } from '../src/sectionMerge';
import type { MergeIO } from '../src/sectionMerge';

const FIRST = '---\nbinder-order: 10\n---\nFirst body.\n';
const SECOND = '---\nbinder-order: 20\n---\nSecond body.\n';
const MERGED = '---\nbinder-order: 10\n---\nFirst body.\n\nSecond body.\n';

type Trash = 'ok-true' | 'ok-no-value' | 'returns-false' | 'throws' | 'removes-then-throws';

// Two files in memory and a trash step that behaves as told.
function fakeVault(trash: Trash, editAfterMerge?: string) {
  const files: { first: string; second: string | null } = { first: FIRST, second: SECOND };
  const calls: string[] = [];
  const io: MergeIO = {
    readFirst: () => Promise.resolve(files.first),
    readSecond: () => Promise.resolve(files.second ?? ''),
    writeFirst: (text) => {
      calls.push('write');
      files.first = text;
      return Promise.resolve();
    },
    restoreFirst: (expected, original) => {
      calls.push('restore');
      if (files.first === expected) files.first = original;
      return Promise.resolve(files.first === original);
    },
    trashSecond: () => {
      calls.push('trash');
      // The writer (or a sync client) changes the first file while the
      // trash step is still running.
      if (editAfterMerge !== undefined) files.first = editAfterMerge;
      switch (trash) {
        case 'ok-true':
          files.second = null;
          return Promise.resolve(true);
        case 'ok-no-value':
          files.second = null;
          return Promise.resolve(undefined);
        case 'returns-false':
          return Promise.resolve(false);
        case 'throws':
          return Promise.reject(new Error('EBUSY: resource busy or locked'));
        case 'removes-then-throws':
          files.second = null;
          return Promise.reject(new Error('index update failed'));
      }
    },
    secondExists: () => Promise.resolve(files.second !== null),
  };
  return { files, calls, io };
}

describe('runMerge', () => {
  it('merges and trashes the second file', async () => {
    const v = fakeVault('ok-true');
    expect(await runMerge(v.io)).toEqual({ kind: 'merged' });
    expect(v.files).toEqual({ first: MERGED, second: null });
    expect(v.calls).toEqual(['write', 'trash']);
  });

  it('treats a trash step that resolves with no value as success (older Obsidian)', async () => {
    const v = fakeVault('ok-no-value');
    expect(await runMerge(v.io)).toEqual({ kind: 'merged' });
    expect(v.files).toEqual({ first: MERGED, second: null });
    expect(v.calls).toEqual(['write', 'trash']);
  });

  it('puts the first file back when the trash step quietly reports failure', async () => {
    const v = fakeVault('returns-false');
    expect(await runMerge(v.io)).toEqual({ kind: 'undone' });
    expect(v.files).toEqual({ first: FIRST, second: SECOND });
    expect(v.calls).toEqual(['write', 'trash', 'restore']);
  });

  it('puts the first file back when the trash step throws', async () => {
    const v = fakeVault('throws');
    const outcome = await runMerge(v.io);
    expect(outcome.kind).toBe('undone');
    expect(outcome.error).toEqual(new Error('EBUSY: resource busy or locked'));
    expect(v.files).toEqual({ first: FIRST, second: SECOND });
  });

  it('leaves the first file alone when it was edited between the merge and the failed trash step', async () => {
    const edited = MERGED + 'One more line.\n';
    for (const trash of ['returns-false', 'throws'] as const) {
      const v = fakeVault(trash, edited);
      expect((await runMerge(v.io)).kind).toBe('doubled');
      expect(v.files).toEqual({ first: edited, second: SECOND });
    }
  });

  it('keeps the merge when the trash step throws after the file was removed', async () => {
    const v = fakeVault('removes-then-throws');
    expect((await runMerge(v.io)).kind).toBe('merged');
    expect(v.files).toEqual({ first: MERGED, second: null });
    expect(v.calls).toEqual(['write', 'trash']);
  });

  it('passes the heading option through to the merged text', async () => {
    const v = fakeVault('ok-true');
    await runMerge(v.io, { headingTitle: 'Chapter 2' });
    expect(v.files.first).toBe('---\nbinder-order: 10\n---\nFirst body.\n\n## Chapter 2\n\nSecond body.\n');
  });

  it('changes nothing when the first file cannot be written', async () => {
    const v = fakeVault('ok-true');
    v.io.writeFirst = () => Promise.reject(new Error('disk full'));
    await expect(runMerge(v.io)).rejects.toThrow('disk full');
    expect(v.files).toEqual({ first: FIRST, second: SECOND });
    expect(v.calls).toEqual([]);
  });
});
