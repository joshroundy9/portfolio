import visaPhoto from '../assets/experience/visa.jpg';
import usaaBuilding from '../assets/experience/usaa-building.jpg';
import nysIts from '../assets/experience/nys-its.png';
import usaaLogo from '../assets/experience/usaa-logo.png';
import samsClub from '../assets/experience/samsclub.png';
import target from '../assets/experience/target.png';

const jobs = [
  {
    title: 'Software Engineer',
    company: 'Visa',
    location: 'Bellevue, WA',
    dates: 'Dec 2025 – Present',
    image: visaPhoto,
    imageAlt: 'Visa team holiday photo booth prints',
    native: true,
    tags: ['Python', 'React', 'ClickHouse', 'LangGraph'],
    bullets: [
      "Led development of an AI assistant that lets Visa's business customers ask questions about their payment data in plain English and get answers back as charts and tables. Recognized with a Visa Acceptance Platform Impact Award.",
      "Made the assistant's answers more accurate and reliable, and built a way to grade its responses so the team could keep improving it.",
    ],
  },
  {
    title: 'Software Engineer III',
    company: 'USAA',
    location: 'San Antonio, TX',
    dates: 'Jan 2025 – Dec 2025',
    image: usaaBuilding,
    imageAlt: 'USAA headquarters building',
    native: true,
    tags: ['Go', 'Spring Boot', 'AWS', 'Kafka'],
    bullets: [
      "Built behind-the-scenes systems that help USAA's fraud team review and respond to suspicious account activity, working with an outside fintech partner.",
      "Automated the gathering of information investigators need for each fraud case, saving them significant time and helping reduce fraud losses for USAA members.",
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'New York State Office of Information Technology Services',
    location: 'Albany, NY',
    dates: 'Aug 2024 – Jan 2025',
    image: nysIts,
    imageAlt: 'NYS Information Technology Services logo',
    native: true,
    tags: ['C#', '.NET Core', 'Azure'],
    bullets: [
      "Built and launched a web app that automatically fixes setup issues in Child Protective Services case records, so caseworkers wait far less for problems to be resolved.",
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'USAA',
    location: 'San Antonio, TX',
    dates: 'May 2024 – Aug 2024',
    image: usaaLogo,
    imageAlt: 'USAA logo',
    native: true,
    tags: ['Spring Boot', 'Snowflake'],
    bullets: [
      "Built a shared tool that lets engineering teams automate repetitive data tasks and recover from common database errors, later adopted by several teams.",
    ],
  },
  {
    title: 'Retail Through College',
    company: "Sam's Club & Target",
    location: 'Albany, NY area',
    dates: 'Oct 2021 – May 2024',
    retail: true,
    bullets: [
      'Worked full-time in retail while earning my computer science degree, starting as a fulfillment team member at Target.',
      "Went on to lead my own team as Merchandising Team Leader at Sam's Club, interviewing, recruiting, scheduling, and training new associates.",
    ],
  },
];

function JobImage({ job }) {
  if (job.retail) {
    return (
      <div className="relative w-48 sm:w-56 aspect-[4/3] shrink-0 rounded-2xl bg-slate-50 shadow-sm ring-1 ring-slate-200 overflow-hidden">
        <img
          src={target}
          alt="Target logo"
          className="absolute bottom-[10%] right-[16%] h-[52%] aspect-square object-cover rounded-xl shadow-md ring-1 ring-slate-200 rotate-[10deg]"
        />
        <img
          src={samsClub}
          alt="Sam's Club logo"
          className="absolute top-[10%] left-[16%] h-[58%] aspect-square object-cover rounded-xl shadow-lg ring-2 ring-white z-10"
        />
      </div>
    );
  }
  if (job.native) {
    return (
      <img
        src={job.image}
        alt={job.imageAlt}
        className="w-48 sm:w-56 h-auto shrink-0 rounded-2xl shadow-sm ring-1 ring-slate-200"
      />
    );
  }
  return (
    <img
      src={job.image}
      alt={job.imageAlt}
      className="w-20 h-20 sm:w-32 sm:h-32 shrink-0 object-cover rounded-2xl shadow-sm ring-1 ring-slate-200"
    />
  );
}

function Experience() {
  return (
    <section className="px-6 sm:px-8 pb-16 md:mt-16 max-w-6xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-8">Experience</h2>
      <ol className="flex flex-col gap-5">
        {jobs.map((job) => (
          <li
            key={`${job.company}-${job.dates}`}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6"
          >
            <div className="shrink-0 sm:w-56 flex">
              <JobImage job={job} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">{job.title}</h3>
                <span className="text-sm text-slate-500 whitespace-nowrap">{job.dates}</span>
              </div>
              <p className="text-slate-600 font-medium">
                {job.company}
                <span className="text-slate-400 font-normal"> · {job.location}</span>
              </p>
              <ul className="list-disc pl-5 mt-3 space-y-1.5 text-slate-600 leading-relaxed">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {job.tags && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {job.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
