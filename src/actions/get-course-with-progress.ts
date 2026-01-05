import { db } from "@/lib/db";

interface GetCourseWithProgressProps {
  userId: string;
  courseId: string;
}

export const getCourseWithProgress = async ({
  userId,
  courseId,
}: GetCourseWithProgressProps) => {
  try {
    const course = await db.course.findUnique({
      where: {
        id: courseId,
      },
      include: {
        modules: {
          orderBy: {
            order: "asc",
          },
          include: {
            lessons: {
              orderBy: {
                order: "asc",
              },
            },
          },
        },
      },
    });

    if (!course) {
      return null;
    }

    // Check if user has purchased the course
    // For now we check "Purchase" model or "Enrollment". Schema says "Enrollment".
    const enrollment = await db.enrollment.findUnique({
        where: {
            userId_courseId: {
                userId,
                courseId
            }
        }
    })

    const hasActiveSubscription = !!enrollment; // Or check specific payment status if we add that later

    // TODO: Fetch progress for each lesson (future feature)
    // For now just return the course structure
    
    return {
      course,
      progressCount: enrollment?.progress || 0, // Mock progress for now
      hasActiveSubscription
    };

  } catch (error) {
    console.log("[GET_COURSE_WITH_PROGRESS]", error);
    return null;
  }
};
