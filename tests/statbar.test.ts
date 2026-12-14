import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHidden, STAT_ITEMS } from "../src/statbar.ts";

test("저장된 값이 없거나 깨졌으면 모든 항목을 보여 준다", () => {
  for (const raw of [null, "", "{깨짐", "{}", "3", "null"]) assert.equal(parseHidden(raw).size, 0);
});

test("숨긴 항목을 읽고, 모르는 항목은 버린다", () => {
  assert.deepEqual([...parseHidden('["gpu","net","없는항목",1]')], ["gpu", "net"]);
});

test("항목 이름은 겹치지 않는다", () => {
  assert.equal(new Set(STAT_ITEMS.map((i) => i.key)).size, STAT_ITEMS.length);
});
