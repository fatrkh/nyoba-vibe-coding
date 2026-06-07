import { Elysia, t } from "elysia";
import { db } from "./db";
import { todos } from "./db/schema";

const port = process.env.PORT || 3000;

const app = new Elysia()
  .get("/", () => ({ status: "ok", message: "Elysia server is running!" }))
  .get("/todos", async () => {
    try {
      const allTodos = await db.select().from(todos);
      return allTodos;
    } catch (error) {
      console.error(error);
      return { error: "Failed to fetch todos" };
    }
  })
  .post(
    "/todos",
    async ({ body }) => {
      try {
        const result = await db.insert(todos).values({
          title: body.title,
          completed: body.completed ?? false,
        });
        return { success: true, insertId: result[0].insertId };
      } catch (error) {
        console.error(error);
        return { error: "Failed to create todo" };
      }
    },
    {
      body: t.Object({
        title: t.String(),
        completed: t.Optional(t.Boolean()),
      }),
    }
  )
  .listen(port);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
