import { Router } from "express";
import { db } from "../db";
import { projects, tasks } from "../db/schema";
import { eq } from "drizzle-orm";

const router = Router();

// GET /projects - all projects with their tasks
router.get("/", async (_req, res) => {
  const allProjects = db.select().from(projects).all();
  const allTasks = db.select().from(tasks).all();

  const result = allProjects.map((project) => ({
    ...project,
    tasks: allTasks.filter((t) => t.projectId === project.id),
  }));

  res.json(result);
});

// POST /projects - create a project
router.post("/", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "name is required" });
  }

  const [project] = db.insert(projects).values({ name }).returning().all();
  res.status(201).json(project);
});

// PUT /projects/:id - update a project
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "name is required" });
  }

  const [updated] = db
    .update(projects)
    .set({ name })
    .where(eq(projects.id, id))
    .returning()
    .all();

  if (!updated) return res.status(404).json({ error: "Project not found" });

  res.json(updated);
});

// DELETE /projects/:id - delete a project (cascades to tasks)
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const [deleted] = db
    .delete(projects)
    .where(eq(projects.id, id))
    .returning()
    .all();

  if (!deleted) return res.status(404).json({ error: "Project not found" });

  res.json({ message: "Project deleted", id });
});

export default router;
