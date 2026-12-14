import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    fixNodeEsmRelativeImports,
    runSmokePackage,
    verifyTarballContents,
} from '../scripts/smoke-package-lib.mjs';
import config from '../vitest.config.ts';

const roots = [];
function fixture() {
    const root = mkdtempSync(join(tmpdir(), 'tree-core-tooling-'));
    roots.push(root);
    return root;
}
afterEach(() => {
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function archive(root, files) {
    const parent = join(root, 'archive');
    mkdirSync(join(parent, 'package'), { recursive: true });
    for (const [name, content] of Object.entries(files)) {
        const file = join(parent, 'package', name);
        mkdirSync(resolve(file, '..'), { recursive: true });
        writeFileSync(file, content);
    }
    const output = join(root, 'fixture.tgz');
    execFileSync('tar', ['-czf', output, '-C', parent, 'package']);
    return output;
}

describe('owning package production tools', () => {
    it('keeps source coverage and package test collection strict', () => {
        expect(config.test.coverage.thresholds).toEqual({
            statements: 100,
            branches: 100,
            functions: 100,
            lines: 100,
            perFile: true,
        });
        expect(config.test.include).toContain('tests/**/*.test.mjs');
    });

    it('normalizes only real relative ESM file and directory owners', () => {
        const root = fixture();
        fixNodeEsmRelativeImports(join(root, 'missing'));
        mkdirSync(join(root, 'nested'));
        for (const file of ['owner.js', 'already.mjs', 'nested/index.js'])
            writeFileSync(join(root, file), 'export const value = 1;');
        writeFileSync(join(root, 'ignored.txt'), 'not JavaScript');
        const input =
            "import './owner';\nexport { value } from './nested';\nimport 'external';\nimport './already.mjs';\nimport './missing';";
        writeFileSync(join(root, 'index.js'), input);
        writeFileSync(join(root, 'types.d.ts'), "export * from './owner';");
        fixNodeEsmRelativeImports(root);
        expect(readFileSync(join(root, 'index.js'), 'utf8')).toBe(
            input.replace("'./owner'", "'./owner.js'").replace("'./nested'", "'./nested/index.js'"),
        );
        expect(readFileSync(join(root, 'types.d.ts'), 'utf8')).toContain("'./owner.js'");
        fixNodeEsmRelativeImports(root);
    });

    it('checks actual archive members, declared entries and forbidden package leaks', () => {
        const files = {
            'package.json': '{}',
            'README.md': 'readme',
            LICENSE: 'MIT',
            'dist/index.js': 'export {};',
            'dist/index.d.ts': 'export {};',
        };
        const pkg = {
            main: './dist/index.js',
            types: './dist/index.d.ts',
            exports: {
                '.': { import: './dist/index.js', types: './dist/index.d.ts' },
                './string': './dist/index.js',
                './null': null,
            },
        };
        verifyTarballContents(archive(fixture(), files), pkg);
        verifyTarballContents(
            archive(fixture(), { 'package.json': '{}', 'README.md': 'readme', LICENSE: 'MIT' }),
            {},
        );
        const missing = { ...files };
        delete missing['dist/index.d.ts'];
        expect(() => verifyTarballContents(archive(fixture(), missing), pkg)).toThrow(
            'missing required path',
        );
        for (const name of [
            'tests/leaked.ts',
            'coverage/lcov.info',
            'node_modules/leaked.js',
            '.env',
            'src/leaked.ts',
            'scripts/leaked.mjs',
            '.github/leaked.yml',
            'README.standalone.md',
            'prompts/leaked.md',
            'log/PROMPT_LOG.txt',
        ]) {
            expect(() =>
                verifyTarballContents(
                    archive(fixture(), { ...files, [name]: 'private fixture' }),
                    pkg,
                ),
            ).toThrow('unwanted path');
        }
    });

    it('builds, packs, installs and checks a disposable package through the real tools', () => {
        const root = fixture();
        const scripts = resolve(import.meta.dirname, '../scripts');
        mkdirSync(join(root, 'scripts'));
        cpSync(join(scripts, 'smoke-package-lib.mjs'), join(root, 'scripts/smoke-package-lib.mjs'));
        writeFileSync(
            join(root, 'package.json'),
            JSON.stringify({
                name: 'tree-core-smoke-fixture',
                version: '1.0.0',
                type: 'module',
                main: './dist/index.js',
                types: './dist/index.d.ts',
                files: ['dist', 'README.md', 'LICENSE'],
                scripts: { build: 'node scripts/build.mjs' },
            }),
        );
        writeFileSync(join(root, 'README.md'), 'Fixture package');
        writeFileSync(join(root, 'LICENSE'), 'MIT');
        writeFileSync(
            join(root, 'scripts/build.mjs'),
            "import { mkdirSync, writeFileSync } from 'node:fs'; mkdirSync('dist', {recursive:true}); writeFileSync('dist/index.js', 'export const fixture = true;'); writeFileSync('dist/index.d.ts', 'export declare const fixture: boolean;');",
        );
        runSmokePackage({ runtimeChecks: [{ exports: ['fixture'] }] }, root);
        // Missing exports must fail the actual installed consumer, not a source alias.
        assert.throws(() =>
            runSmokePackage({ runtimeChecks: [{ subpath: '.', exports: ['absent'] }] }, root),
        );
        // An unbuildable package must stop before it can be approved for publication.
        writeFileSync(join(root, 'scripts/build.mjs'), "throw new Error('broken build fixture');");
        assert.throws(() => runSmokePackage({}, root));
    }, 120000);

    it('checks the real owning public root and strict installed declarations', async () => {
        const output = vi.spyOn(console, 'log');
        const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
        try {
            await import('../scripts/fix-node-esm-relative-imports.mjs');
            await import('../scripts/smoke-package.mjs');
            expect(output).toHaveBeenCalledWith(
                expect.stringMatching(/^tarball contents audit OK \(\d+ paths\)$/),
            );
            expect(output).toHaveBeenCalledWith('type declaration checks OK');
            expect(output).toHaveBeenCalledWith(`smoke-package: OK (${pkg.name}@${pkg.version})`);
        } finally {
            output.mockRestore();
        }
    }, 120000);
});
