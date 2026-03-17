"use client";
import courseData from "@/Data/music_courses.json";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { MovingBorderDemo } from "@/components/MovingBorderDemo";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
}

const FeaturedCourses = () => {
  const FeaturedCourses = courseData.courses.filter(
    (course: Course) => course.isFeatured
  );

  return (
    <div className="py-12 bg-gray-900">
      <div>
        <div className="text-center">
          <h2 className="text-3xl text-cyan-500 font-semibold">
            Featured Courses{" "}
          </h2>
          <p className="text-6xl  font-bold py-5">Learn With the Best</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {FeaturedCourses.map((course: Course) => (
          <BackgroundGradient
            key={course.id}
            className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm"
          >
            <div className="p-6 sm:p-8 flex flex-col items-center text-center flex-grow">
              {/* Title */}
              <p className="text-xl sm:text-2xl font-bold text-black dark:text-neutral-200 mb-4">
                {course.title}
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 flex-grow leading-relaxed">
                {course.description}
              </p>

              {/* Call to Action Link */}
              <div className="mt-6">
                <a
                  href={`/courses/${course.slug}`}
                  className="inline-block px-5 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 text-sm font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition duration-200"
                >
                  Learn more
                </a>
              </div>
            </div>
          </BackgroundGradient>
        ))}
      </div>
      <div className="flex pt-14 justify-center">
        <MovingBorderDemo />
      </div>
    </div>
  );
};

export default FeaturedCourses;
