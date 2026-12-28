import assert from 'node:assert/strict';
import test from 'node:test';
import { readEngines, readNvmrc, toolchainErrors } from '@quadriviumpress/myst-tools/check-toolchain';

test('this repository is consistent: .nvmrc satisfies engines.node', () => {
  const engines = readEngines();
  const nvmrc = readNvmrc();
  assert.ok(engines.node, 'package.json declares engines.node');
  assert.deepEqual(
    toolchainErrors({ engines, nodeVersion: `${nvmrc ?? '0'}.0.0`, npmMajor: undefined, nvmrc }),
    [],
  );
});
