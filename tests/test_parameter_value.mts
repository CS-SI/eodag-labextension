import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { IParameter } from '../src/types.ts';

import {
  carrySelected,
  createQueryablesRequestGuard,
  displayedParameterValue,
  selectParameterValue
} from '../src/utils/parameterValue.ts';

test('a list queryable stays a list when a new option is chosen', () => {
  // ecmwf:month default ["01"] is emitted as a list; choosing 02 must not
  // become the string "02" (issue #237).
  const next = selectParameterValue('string', ['01'], {
    value: '02',
    label: '02'
  });
  assert.deepEqual(next, ['02']);
});

test('an array schema stays a list even if the control emits one option', () => {
  const next = selectParameterValue('array', undefined, {
    value: '02',
    label: '02'
  });
  assert.deepEqual(next, ['02']);
});

test('a string queryable stays a string', () => {
  const next = selectParameterValue('string', '0', {
    value: '1',
    label: '1'
  });
  assert.equal(next, '1');
});

test('a multi-select stays a list of values', () => {
  const next = selectParameterValue(
    'array',
    ['01'],
    [
      { value: '01', label: '01' },
      { value: '02', label: '02' }
    ]
  );
  assert.deepEqual(next, ['01', '02']);
});

test('clearing the control drops the value', () => {
  assert.equal(selectParameterValue('array', ['01'], null), undefined);
});

test('a refresh keeps the selected list instead of the echoed scalar', () => {
  const previous: IParameter[] = [
    {
      key: 'month',
      value: { type: 'string', selected: ['02'] },
      mandatory: false
    }
  ];
  const next: IParameter[] = [
    {
      key: 'month',
      value: { type: 'string', default: '02' },
      mandatory: false
    },
    { key: 'year', value: { type: 'string' }, mandatory: false }
  ];
  const merged = carrySelected(previous, next);
  assert.deepEqual(merged[0].value.selected, ['02']);
  assert.equal(merged[0].value.default, '02');
  assert.ok(!('selected' in merged[1].value));
});

test('a cleared selection stays cleared after a refresh', () => {
  const previous: IParameter[] = [
    {
      key: 'month',
      value: { type: 'string', selected: undefined },
      mandatory: false
    }
  ];
  const next: IParameter[] = [
    { key: 'month', value: { type: 'string', default: '02' }, mandatory: false }
  ];
  const value = carrySelected(previous, next)[0].value;
  assert.equal(value.selected, undefined);
  assert.equal(displayedParameterValue(value), undefined);
  assert.equal(displayedParameterValue({ default: '02' }), '02');
});

test('only the latest queryables request can apply its response', async () => {
  const guard = createQueryablesRequestGuard();
  let finishOld: (value: string) => void = () => {};
  const oldResponse = new Promise<string>(resolve => {
    finishOld = resolve;
  });
  const isOldCurrent = guard.start();
  let result = '';
  const oldRequest = oldResponse.then(value => {
    if (isOldCurrent()) {
      result = value;
    }
  });

  guard.invalidate();
  const isNewCurrent = guard.start();
  if (isNewCurrent()) {
    result = 'new collection';
  }
  finishOld('old collection');
  await oldRequest;
  assert.equal(result, 'new collection');
  guard.invalidate();
  assert.equal(isNewCurrent(), false);
});
