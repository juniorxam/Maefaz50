import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createRsvp } from "./db";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  rsvp: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().trim().min(2).max(160),
          contact: z.string().trim().regex(/^[+0-9 ()-]+$/, "Informe apenas seu WhatsApp com DDD").refine(value => { const digits = value.replace(/\D/g, ""); return digits.length >= 10 && digits.length <= 15; }, "Informe um WhatsApp válido com DDD"),
          companions: z.number().int().min(0).max(10),
          notes: z.string().trim().max(1000).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        await createRsvp({
          name: input.name,
          contact: input.contact,
          companions: input.companions,
          notes: input.notes || null,
        });

        return {
          success: true,
          message: "A tua presença ficou guardada. Vai ser muito especial celebrar contigo!",
        } as const;
      }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;

