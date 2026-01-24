import React from 'react';
import { courses } from './CourseData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const CourseOfferings = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Course Offerings</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-14"
        >
          {courses.map((course) => (
            <SwiperSlide key={course.id}>
              <div className="bg-white border border-gray-100 rounded-2xl shadow-lg overflow-hidden h-full flex flex-col transition-transform hover:-translate-y-2 duration-300">
                {/* Course Image */}
                <div className="h-56 w-full overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.category} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold text-blue-950 mb-4">{course.category}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {course.description}
                  </p>
                  
                  <button className="bg-cyan-400 hover:bg-cyan-500 text-white text-xs font-bold px-4 py-1.5 rounded-md transition-colors mb-6">
                    Show More
                  </button>

                  {/* Tags Grid */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {course.tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="bg-cyan-400 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom Global Styles for Swiper Arrows */}
      <style jsx global>{`
        .swiper-button-next, .swiper-button-prev {
          color: #22d3ee !important; /* Cyan-400 */
          background: white;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }
        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 18px !important;
          font-weight: bold;
        }
        .swiper-pagination-bullet-active {
          background: #22d3ee !important;
        }
      `}</style>
    </section>
  );
};

export default CourseOfferings;