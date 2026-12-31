import assert from "node:assert/strict";
import test from "node:test";
import { GET as getModules } from "../app/api/modules/route";
import {
  GET as getProgress,
  POST as postProgress,
} from "../app/api/progress/route";
import { POST as submitLab } from "../app/api/labs/[labId]/submit/route";
import {
  getAllModules,
  getLab,
  getLesson,
} from "../lib/course/data";
import {
  TRACKABLE_LAB_IDS,
  TRACKABLE_LESSON_IDS,
  TRACKABLE_QUIZ_IDS,
  TOTAL_TRACKABLE_ITEMS,
} from "../lib/course/trackable";

test("all seven public modules include a bundled lesson, lab, and quiz", async () => {
  const { modules } = await getAllModules();

  assert.equal(modules.length, 7);
  assert.equal(
    modules.reduce((count, courseModule) => count + courseModule.quiz.questions.length, 0),
    29,
  );
  assert.equal(TOTAL_TRACKABLE_ITEMS, 21);
  assert.equal(TRACKABLE_LESSON_IDS.length, 7);
  assert.equal(TRACKABLE_LAB_IDS.length, 7);
  assert.equal(TRACKABLE_QUIZ_IDS.length, 7);

  for (const courseModule of modules) {
    assert.equal(courseModule.status, "available");
    assert.equal(courseModule.lessons.length, 1, `${courseModule.slug} lesson`);
    assert.equal(courseModule.labs.length, 1, `${courseModule.slug} lab`);

    const lesson = await getLesson(courseModule.id, courseModule.lessons[0].id);
    assert.ok(lesson?.content.trim(), `${courseModule.slug} lesson content`);

    const lab = await getLab(courseModule.id, courseModule.labs[0].id);
    assert.ok(lab, `${courseModule.slug} lab content`);
    assert.equal(lab.steps.length, courseModule.labs[0].stepCount);
    assert.ok(lab.steps.some((step) => step.type === "checkpoint"));
  }
});

test("catalog APIs expose modules and do not persist progress", async () => {
  const modulesResponse = await getModules();
  const modulesPayload = await modulesResponse.json();
  assert.equal(modulesResponse.status, 200);
  assert.equal(modulesPayload.count, 7);
  assert.equal(modulesPayload.source, "catalog");

  const progressResponse = await getProgress();
  const progressPayload = await progressResponse.json();
  assert.equal(progressResponse.status, 200);
  assert.deepEqual(progressPayload.progress, []);
  assert.deepEqual(progressPayload.submissions, []);
  assert.equal(progressPayload.source, "browser-local");

  const retiredResponse = await postProgress();
  assert.equal(retiredResponse.status, 410);
  assert.equal((await retiredResponse.json()).persisted, false);
});

test("lab submission grades known checkpoints statelessly and rejects invalid input", async () => {
  const { modules } = await getAllModules();
  const firstLab = await getLab(modules[0].id, modules[0].labs[0].id);
  assert.ok(firstLab);
  const checkpoint = firstLab.steps.find((step) => step.type === "checkpoint");
  assert.ok(checkpoint?.checkpoint);
  const answer = checkpoint.checkpoint.answer.split("|")[0];
  const context = { params: Promise.resolve({ labId: firstLab.lab.id }) };

  const accepted = await submitLab(
    new Request("http://localhost/api/labs/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ answers: { [checkpoint.id]: answer } }),
    }),
    context,
  );
  const acceptedPayload = await accepted.json();
  assert.equal(accepted.status, 200);
  assert.equal(acceptedPayload.score, 100);
  assert.equal(acceptedPayload.persisted, false);
  assert.equal(acceptedPayload.passed, true);

  const invalid = await submitLab(
    new Request("http://localhost/api/labs/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ answers: { unknown: "answer" } }),
    }),
    context,
  );
  assert.equal(invalid.status, 400);

  const unknownLab = await submitLab(
    new Request("http://localhost/api/labs/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ answers: {} }),
    }),
    { params: Promise.resolve({ labId: "not-a-lab" }) },
  );
  assert.equal(unknownLab.status, 404);
});
