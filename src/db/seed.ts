import { db } from "./index";
import { projects, tasks } from "./schema";

async function seed() {
  console.log("Seeding database...");

  // Clear existing data
  await db.delete(tasks);
  await db.delete(projects);

  // Seed projects
  const [p1] = db
    .insert(projects)
    .values({ name: "Task Management Dashboard" })
    .returning()
    .all();

  const [p2] = db
    .insert(projects)
    .values({ name: "Mobile App Redesign" })
    .returning()
    .all();

  // Seed tasks for project 1
  db.insert(tasks)
    .values([
      {
        projectId: p1.id,
        title: "Design UI",
        description: "Create dashboard layout",
        duedate: "2026-04-22",
        status: "todo",
      },
      {
        projectId: p1.id,
        title: "Build Components",
        description: "Create reusable components",
        duedate: "2026-04-23",
        status: "in_progress",
      },
      {
        projectId: p1.id,
        title: "Fix Bugs",
        description: "Resolve UI issues",
        duedate: "2026-04-24",
        status: "done",
      },
      {
        projectId: p1.id,
        title: "Setup Routing",
        description: "Configure React Router",
        duedate: "2026-04-25",
        status: "todo",
      },
      {
        projectId: p1.id,
        title: "API Integration",
        description: "Connect frontend with backend APIs",
        duedate: "2026-04-26",
        status: "in_progress",
      },
      {
        projectId: p1.id,
        title: "Authentication",
        description: "Implement login and signup",
        duedate: "2026-04-27",
        status: "todo",
      },
      {
        projectId: p1.id,
        title: "Optimize Performance",
        description: "Improve app speed and loading time",
        duedate: "2026-04-28",
        status: "in_progress",
      },
      {
        projectId: p1.id,
        title: "Write Tests",
        description: "Add unit and integration tests",
        duedate: "2026-04-29",
        status: "todo",
      },
      {
        projectId: p1.id,
        title: "Fix Responsive Issues",
        description: "Ensure mobile compatibility",
        duedate: "2026-04-30",
        status: "done",
      },
      {
        projectId: p1.id,
        title: "Deploy App",
        description: "Deploy project to hosting platform",
        duedate: "2026-05-01",
        status: "todo",
      },
    ])
    .run();

  // Seed tasks for project 2
  db.insert(tasks)
    .values([
      {
        projectId: p2.id,
        title: "Wireframes",
        description: "Sketch app wireframes",
        duedate: "2026-04-22",
        status: "done",
      },
      {
        projectId: p2.id,
        title: "Design System",
        description: "Define colors, fonts, and components",
        duedate: "2026-04-24",
        status: "in_progress",
      },
      {
        projectId: p2.id,
        title: "Prototype",
        description: "Build interactive prototype",
        duedate: "2026-04-27",
        status: "todo",
      },
      {
        projectId: p2.id,
        title: "User Testing",
        description: "Conduct usability testing sessions",
        duedate: "2026-04-30",
        status: "todo",
      },
    ])
    .run();

  console.log("Seed complete");
  process.exit(0);
}

seed();
