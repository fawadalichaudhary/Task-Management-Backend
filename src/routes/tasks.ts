import { Router } from "express";
import { db } from "../db";
import { tasks } from "../db/schema";
import { eq } from "drizzle-orm";

const router = Router({ mergeParams: true }); // mergeParams to access :projectId

// GET /projects/:projectId/tasks - all tasks for a project
router.get("/", (req, res) => {
  const projectId = Number(req.params.projectId);
  const result = db
    .select()
    .from(tasks)
    .where(eq(tasks.projectId, projectId))
    .all();
  res.json(result);
});

// POST /projects/:projectId/tasks - create a task
router.post("/", (req, res) => {
  const projectId = Number(req.params.projectId);
  const { title, description = "", duedate, status = "todo" } = req.body;

  if (!title || !duedate) {
    return res.status(400).json({ error: "title and duedate are required" });
  }

  const [task] = db
    .insert(tasks)
    .values({ projectId, title, description, duedate, status })
    .returning()
    .all();

  res.status(201).json(task);
});

// PUT /projects/:projectId/tasks/:taskId - update a task
router.put("/:taskId", (req, res) => {
  const taskId = Number(req.params.taskId);
  const { title, description, duedate, status } = req.body;

  const [updated] = db
    .update(tasks)
    .set({
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(duedate !== undefined && { duedate }),
      ...(status !== undefined && { status }),
    })
    .where(eq(tasks.id, taskId))
    .returning()
    .all();

  if (!updated) return res.status(404).json({ error: "Task not found" });

  res.json(updated);
});

// DELETE /projects/:projectId/tasks/:taskId - delete a task
router.delete("/:taskId", (req, res) => {
  const taskId = Number(req.params.taskId);

  const [deleted] = db
    .delete(tasks)
    .where(eq(tasks.id, taskId))
    .returning()
    .all();

  if (!deleted) return res.status(404).json({ error: "Task not found" });

  res.json({ message: "Task deleted", id: taskId });
});

export default router;
