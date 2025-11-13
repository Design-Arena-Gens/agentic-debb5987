import { testimonials } from "@/lib/data";

const Testimonials = () => (
  <div className="grid gap-6 md:grid-cols-2">
    {testimonials.map((testimonial) => (
      <figure key={testimonial.name} className="card space-y-5">
        <blockquote className="text-lg text-slate-200">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="text-sm font-medium text-primary-200">
          {testimonial.name}
          <span className="block text-xs font-normal text-slate-400">
            {testimonial.title}
          </span>
        </figcaption>
      </figure>
    ))}
  </div>
);

export default Testimonials;
