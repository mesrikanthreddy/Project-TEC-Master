import assert from "node:assert/strict";
import test from "node:test";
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
import { scoreLabAnswers } from "../lib/labs";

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

test("lab checkpoints grade in-browser without server persistence", async () => {
  const { modules } = await getAllModules();
  const firstLab = await getLab(modules[0].id, modules[0].labs[0].id);
  assert.ok(firstLab);
  const checkpoint = firstLab.steps.find((step) => step.type === "checkpoint");
  assert.ok(checkpoint?.checkpoint);
  const answer = checkpoint.checkpoint.answer.split("|")[0];
  const result = scoreLabAnswers(firstLab.steps, { [checkpoint.id]: answer });
  assert.equal(result.score, 100);
  assert.equal(result.correct, 1);
  assert.equal(result.total, 1);

  const incorrect = scoreLabAnswers(firstLab.steps, {
    [checkpoint.id]: "incorrect",
  });
  assert.equal(incorrect.score, 0);
  assert.equal(incorrect.correct, 0);
});
