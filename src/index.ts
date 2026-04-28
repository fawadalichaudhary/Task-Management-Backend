import express from "express";
import cors from "cors";
import { db } from "./db";
import { projects, tasks } from "./db/schema";
import projectsRouter from "./routes/projects";
import tasksRouter from "./routes/tasks";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "*",
    credentials: true,
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    allowedHeaders: "*",
  }),
);
app.use(express.json());

app.use("/projects", projectsRouter);
app.use("/projects/:projectId/tasks", tasksRouter);

app.get("/", (_req, res) => {
  const allProjects = db.select().from(projects).all();
  const allTasks = db.select().from(tasks).all();

  const result = allProjects.map((project) => ({
    ...project,
    tasks: allTasks.filter((t) => t.projectId === project.id),
  }));

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
