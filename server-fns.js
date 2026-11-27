import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Portal credentials issued to the student by the college.
const PORTAL_USERNAME = "MOH24LMHZKGW4";
const PORTAL_PASSWORD = "136309870462";

export const portalLogin = createServerFn({ method: "POST" })
  .validator(
    z.object({
      username: z.string().min(1).max(64),
      password: z.string().min(1).max(128),
    })
  )
  .handler(async ({ data, context }) => {
    const username = data.username.trim().toUpperCase();

    if (username !== PORTAL_USERNAME || data.password !== PORTAL_PASSWORD) {
      return { ok: false, reason: "invalid" };
    }

    const service = context.getBase44().asServiceRole;

    const [studentPage, coursePage, announcementPage, resultPage, txPage, activityPage, resitPage] =
      await Promise.all([
        service.entities.Student.filter({ username }, { limit: 1 }),
        service.entities.Course.filter({ student_username: username }, { sort: "sort_order", limit: 40 }),
        service.entities.Announcement.list({ sort: "-published_date", limit: 6 }),
        service.entities.Result.filter({ student_username: username }, { sort: "sort_order", limit: 200 }),
        service.entities.Transaction.filter({ student_username: username }, { sort: "sort_order", limit: 100 }),
        service.entities.Activity.filter({ student_username: username }, { sort: "sort_order", limit: 60 }),
        service.entities.ResitCourse.filter({ student_username: username }, { sort: "sort_order", limit: 40 }),
      ]);

    const student = studentPage?.items?.[0];
    if (!student) return { ok: false, reason: "no_record" };

    return {
      ok: true,
      session: {
        student,
        courses: coursePage?.items ?? [],
        announcements: announcementPage?.items ?? [],
        results: resultPage?.items ?? [],
        transactions: txPage?.items ?? [],
        activities: activityPage?.items ?? [],
        resitCourses: resitPage?.items ?? [],
      },
    };
  });
