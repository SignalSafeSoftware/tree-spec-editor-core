import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import config from '../vitest.config.ts';

test('the owning test configuration covers runtime and tooling with strict per-file counters', () => {
    assert.equal(config.test.environment, 'node');
    assert.deepEqual(config.test.include, [
        'tests/**/*.test.ts',
        'tests/**/*.test.mjs',
    ]);
    assert.deepEqual(config.test.coverage.thresholds, {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
        perFile: true,
    });
    assert.deepEqual(config.test.coverage.include, [
        'src/**',
        'scripts/**',
        'vitest.config.ts',
    ]);
    assert.deepEqual(config.test.coverage.exclude, ['src/**/*.d.ts']);
    assert.deepEqual(config.test.coverage.reporter, ['text', 'lcov']);
    assert.equal(config.test.coverage.provider, 'v8');
    assert.equal(config.test.coverage.reportsDirectory, 'coverage');
    const [root, subpath] = config.resolve.alias;
    assert.equal(root.find, '@signalsafe/tree-spec-editor-core');
    assert.equal(
        root.replacement,
        resolve(import.meta.dirname, '../src/index.ts'),
    );
    assert.equal(
        subpath.replacement,
        resolve(import.meta.dirname, '../src') + '/$1',
    );
    assert.equal(
        '@signalsafe/tree-spec-editor-core/lib/treeMerge'.replace(
            subpath.find,
            subpath.replacement,
        ),
        resolve(import.meta.dirname, '../src/lib/treeMerge'),
    );
    assert.equal(
        subpath.find.test('@signalsafe/tree-spec/lib/treeMerge'),
        false,
    );
});
