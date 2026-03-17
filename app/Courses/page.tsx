"use client";
import React from 'react'
import coursesData from "@/Data/music_courses.json"
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { div } from 'motion/react-client';
interface  Course{
    id: number,
    title: string,
    slug:  string,
    description: string,
    price: number,
    instructor: string,
    isFeatured: boolean,
    image:string,
}

 function courses() {
  return (
<div className="min-h-screen bg-black py-12 pt-36">
  {/* Page Heading */}
  <h1 className="text-4xl md:text-7xl text-center font-sans font-bold mb-8 text-white">
    All Courses ({coursesData.courses.length})
  </h1>

  {/* Responsive Grid Layout */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 px-4 max-w-7xl mx-auto">
    {coursesData.courses.map((course: Course) => (
      <CardContainer key={course.id} className="inter-var w-full">
        <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-auto rounded-xl p-6 border">
          
          <CardItem
            translateZ="50"
            className="text-xl font-bold text-neutral-600 dark:text-white"
          >
            {course.title}
          </CardItem>

          <CardItem
            as="p"
            translateZ="60"
            className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300 line-clamp-2"
          >
            {course.description}
          </CardItem>

          <CardItem translateZ="100" className="w-full mt-4">
            <img
              src={course.image}
              height="600"
              width="600"
              className="h-48 w-full object-cover rounded-xl group-hover/card:shadow-xl"
              alt={course.title}
            />
          </CardItem>

          <div className="flex justify-between items-center mt-12">
            <CardItem
              translateZ={20}
              className="px-4 py-2 rounded-xl text-sm font-bold text-emerald-500"
            >
              ${course.price}
            </CardItem>
            <CardItem
              translateZ={20}
              as="button"
              className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
            >
              {course.instructor}
            </CardItem>
          </div>
        </CardBody>
      </CardContainer>
    ))}
  </div>
</div>
  );
}


export default courses;