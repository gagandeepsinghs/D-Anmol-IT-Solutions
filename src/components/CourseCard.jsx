import { ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import courseImageFallback from '../assets/images/courses/covers/optimized/course-image-fallback.webp'

export default function CourseCard({ course, showTopics = false }) {
  const topics = (course.modules || []).slice(0, 3).map((module) => typeof module === 'string' ? module : module.title)
  return (
    <article className="course-card">
      <Link to={`/courses/${course.slug}`} className="course-image-link" aria-label={`View ${course.title}`}>
        <img
          className="course-image"
          src={course.image}
          alt=""
          loading="lazy"
          onError={(event) => {
            if (event.currentTarget.dataset.fallbackApplied) return
            event.currentTarget.dataset.fallbackApplied = 'true'
            event.currentTarget.src = courseImageFallback
          }}
        />
        <span className="course-category">{course.category}</span>
      </Link>
      <div className="course-card-content">
        <div className="course-card-meta">
          <span><Clock3 size={14} />3 or 6 months</span>
          <span><MapPin size={14} />Classroom, Mohali</span>
        </div>
        <h3><Link to={`/courses/${course.slug}`}>{course.title}</Link></h3>
        <p>{course.description}</p>
        {showTopics && topics.length > 0 && <div className="course-topic-preview"><strong>Key modules</strong><span>{topics.join(' · ')}</span></div>}
        <div className="course-card-actions">
          <Link to={`/contact?course=${encodeURIComponent(course.title)}`} className="text-link course-enquire-link" aria-label={`Enquire about ${course.title}`}>Enquire <ArrowUpRight size={15} /></Link>
          <Link to={`/courses/${course.slug}`} className="btn-view-course">View Course</Link>
        </div>
      </div>
    </article>
  )
}
