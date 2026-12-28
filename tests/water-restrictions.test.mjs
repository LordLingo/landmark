import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import ts from "typescript";

const source = readFileSync(
  new URL("../app/water-restrictions/water-restriction-data.ts", import.meta.url),
  "utf8",
);
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const waterData = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
);

const centralNoon = (date) => new Date(`${date}T18:00:00.000Z`);

test("Frisco schedule changes automatically at every seasonal boundary", () => {
  const expected = [
    ["2026-03-31", "Winter schedule"],
    ["2026-04-01", "Spring schedule"],
    ["2026-05-31", "Spring schedule"],
    ["2026-06-01", "Summer schedule"],
    ["2026-08-31", "Summer schedule"],
    ["2026-09-01", "Fall schedule"],
    ["2026-10-31", "Fall schedule"],
    ["2026-11-01", "Winter schedule"],
  ];

  for (const [date, status] of expected) {
    const city = waterData.getWaterRestrictionCity(
      "frisco-tx",
      centralNoon(date),
    );
    assert.ok(city.status.startsWith(status), `${date} should use ${status}`);
  }
});

test("Frisco's warm-season hours apply to automatic irrigation even with an exemption", () => {
  for (const date of ["2027-04-01", "2027-06-01", "2027-09-01", "2027-10-31"]) {
    const city = waterData.getWaterRestrictionCity("frisco-tx", centralNoon(date));
    assert.equal(
      city.timeRule,
      "No automatic irrigation from 10 a.m. to 6 p.m., April 1–October 31.",
    );
    assert.match(city.newLandscapeRule, /even with an approved exemption/);
  }

  for (const date of ["2027-03-31", "2027-11-01"]) {
    const city = waterData.getWaterRestrictionCity("frisco-tx", centralNoon(date));
    assert.equal(
      city.timeRule,
      "Automatic lawn sprinkler watering is prohibited November 1–March 31.",
    );
  }
});

test("Prosper schedule changes automatically between winter and warm seasons", () => {
  const winter = waterData.getWaterRestrictionCity(
    "prosper-tx",
    centralNoon("2026-11-01"),
  );
  assert.equal(winter.status, "Winter schedule · One zone day weekly");
  assert.deepEqual(
    winter.schedule.slice(0, 3).map((item) => item.value),
    ["Monday", "Wednesday", "Friday"],
  );

  const warm = waterData.getWaterRestrictionCity(
    "prosper-tx",
    centralNoon("2027-04-01"),
  );
  assert.equal(warm.status, "April–October schedule · Two zone days");
  assert.deepEqual(
    warm.schedule.slice(0, 3).map((item) => item.value),
    ["Monday + Thursday", "Tuesday + Friday", "Wednesday + Saturday"],
  );
});

test("season calculation uses America/Chicago rather than server UTC", () => {
  const beforeMidnightCentral = waterData.getWaterRestrictionCity(
    "frisco-tx",
    new Date("2026-11-01T04:30:00.000Z"),
  );
  const afterMidnightCentral = waterData.getWaterRestrictionCity(
    "frisco-tx",
    new Date("2026-11-01T05:30:00.000Z"),
  );

  assert.ok(beforeMidnightCentral.status.startsWith("Fall schedule"));
  assert.ok(afterMidnightCentral.status.startsWith("Winter schedule"));
});
