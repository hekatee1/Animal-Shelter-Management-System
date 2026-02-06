import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import focusPhoto from '../assets/owner2.jpg';

const About = () => (
  <div className="container mx-auto space-y-16 px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeader
      eyebrow="About Us"
      title="Dedicated to humane solutions for Kathmandu's street animals"
      subtitle="Shree's Animal Rescue Nepal is a non-profit founded by Shreejana Thakuri to rescue, treat, and rehome Kathmandu's street animals."
      align="left"
    />

    <div className="relative overflow-hidden rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/10 via-white to-secondary/60 p-8 shadow-sm">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute -bottom-16 left-10 h-40 w-40 rounded-full bg-secondary/60 blur-2xl" />
      <div className="relative grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
        <div className="space-y-5 text-sm text-slate-700">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Since 2015</p>
          <h2 className="text-3xl font-semibold text-primary sm:text-4xl">
            Rescue, rehab, and rehome with dignity and transparency.
          </h2>
          <p className="leading-relaxed">
            We operate rescue patrols, emergency foster placements, and a rehabilitation
           center. Our team responds to daily rescue calls, provides ongoing treatment, and places animals in safe
            homes locally and internationally.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/adopt"
              className="rounded-full bg-primary px-5 py-2 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-primary-dark"
            >
              Adopt
            </Link>
            <Link
              to="/donate"
              className="rounded-full border border-primary/30 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition hover:bg-primary/10"
            >
              Donate
            </Link>
          </div>
        </div>
        <div className="grid gap-4 rounded-3xl border border-primary/10 bg-white/80 p-6 shadow-lg backdrop-blur">
          {[
            { label: 'Animals rescued', value: '3,000+' },
            { label: 'Animals in care', value: '400+' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-primary/10 bg-secondary/70 p-4 text-center">
              <div className="text-2xl font-semibold text-primary">{stat.value}</div>
              <div className="text-xs uppercase tracking-wide text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="grid gap-10 lg:grid-cols-[1fr,1.1fr]">
      <div className="space-y-6 text-sm leading-relaxed text-slate-700">
        <div id="founder-story" className="scroll-mt-24 flex flex-col gap-4">
          <h3 className="text-2xl font-semibold text-primary">FOUNDER AND CENTER STORY</h3>
        </div>
        <p>
          Shreejana Thakuri is 42 years old, a mother, and a lifelong animal advocate. As a child, she would only go to
          school if she could bring street dogs home. After high school she moved to the United States and studied child
          development. When her father was diagnosed with terminal cancer, she returned to Nepal and chose to dedicate
          her life to rescuing animals.
        </p>
        <p>
          Shree's Animal Rescue Nepal shelters rescued dogs and animals in Kathmandu. The shelter provides rescue
          response, medical care, rehabilitation, and adoption services for animals that have endured severe injury,
          abuse, or illness.
        </p>
        <p>
          Shreejana has sold five houses to fund treatment and sheltering. Her work has saved over three thousand dogs,
          and she continues to respond to daily rescue calls with limited space, limited funding, and unwavering
          commitment.
        </p>
        <div className="space-y-5 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Milestones</p>
          {[
            { year: 'Early years', title: 'Shelter established', detail: 'Rescue operations grew through local support.' },
            { year: '2020', title: 'Permanent land petition', detail: 'Community petition urged government support.' },
            {
              year: 'Today',
              title: 'Rescue calls every day',
              detail: 'The team provides medical care, rehabilitation, and adoptions with limited resources.',
            },
          ].map((step) => (
            <div
              key={step.year}
              className="relative rounded-2xl border border-primary/10 bg-slate-50/80 p-5 pl-12 shadow-sm"
            >
              <span className="absolute left-5 top-6 h-2.5 w-2.5 rounded-full bg-primary" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary">
                  {step.year}
                </span>
              </div>
              <div className="mt-3 text-base font-semibold text-primary">{step.title}</div>
              <div className="mt-1 text-sm text-slate-600">{step.detail}</div>
            </div>
          ))}
        </div>
        <div className="rounded-3xl border border-primary/10 bg-secondary/60 p-5 text-sm text-slate-700">
          <p className="font-semibold text-primary">Philosophy</p>
          <p className="mt-2">
            "My mother always taught me to care for other beings too. The culture and understanding I grew up with made
            me an animal lover. Thus, my biggest dream was to start an Animal Rescue Center when I grow up."
          </p>
        </div>
      </div>
      <div className="space-y-4 rounded-3xl border border-primary/10 bg-white p-6 shadow-lg">
        <h3 className="text-xl font-semibold text-primary">Our Focus Areas</h3>
        <img
          src={focusPhoto}
          alt="Rescue team caring for animals"
          className="w-full rounded-2xl bg-slate-50 object-contain shadow-sm"
          loading="lazy"
        />
        <ul className="list-disc space-y-3 pl-5 text-sm text-slate-700 marker:text-red-500">
          <li className="leading-relaxed">
            <span>
              <strong>Emergency Rescue:</strong> Daily response to calls for abandoned, injured, or abused street
              animals, with safe transport and immediate stabilization.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Medical Care & Recovery:</strong> In-house treatment for injuries, infections, paralysis, and
              chronic conditions, plus ongoing rehabilitation and nutritional support.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Long-Term Shelter:</strong> Safe housing, daily feeding, and attentive care for animals with
              complex needs or long recovery timelines.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Adoptions & Rehoming:</strong> Matching rescued animals with families in Nepal and abroad to give
              them permanent, loving homes.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Advocacy & Fundraising:</strong> Community outreach, social media awareness, and donor support to
              sustain long-term rescue operations.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Emergency Preparedness:</strong> Rapid response planning for disease outbreaks, relocation needs,
              and urgent shelter transitions.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Community Education:</strong> School visits, workshops, and public campaigns to promote humane
              treatment and responsible care.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Spay & Neuter Programs:</strong> Targeted sterilization drives to reduce street animal suffering
              and overcrowding.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Volunteer Training:</strong> Hands-on guidance for safe handling, basic first aid, and rescue
              support roles.
            </span>
          </li>
          <li className="leading-relaxed">
            <span>
              <strong>Partner Collaboration:</strong> Working with local vets, municipalities, and shelters to expand
              rescue capacity.
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div className="grid gap-8 rounded-3xl bg-white p-8 shadow-inner lg:grid-cols-3">
      {[
        {
          title: 'Mission',
          description:
            'To rescue, treat, rehabilitate, and rehome street animals with compassion, transparency, and community support.',
        },
        {
          title: 'Vision',
          description:
            'A Kathmandu where every animal receives timely medical care, safety, and the chance to belong to a loving family.',
        },
        {
          title: 'Values',
          description:
            'Compassion, Accountability, Collaboration, Education, and Innovation guide our everyday decisions.',
        },
      ].map((item) => (
        <div key={item.title} className="rounded-2xl border border-primary/5 bg-secondary p-6 text-sm text-slate-700">
          <h4 className="text-lg font-semibold text-primary">{item.title}</h4>
          <p className="mt-3 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>

    <div className="rounded-3xl border border-primary/10 bg-gradient-to-r from-primary to-primary-dark p-8 text-secondary shadow-lg">
      <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
        <div>
          <h3 className="text-2xl font-semibold">Ready to be part of the rescue?</h3>
          <p className="mt-2 text-sm text-secondary/90">
            Support our rescue network with a donation, adoption, or by volunteering your time.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link
            to="/volunteer"
            className="rounded-full bg-secondary px-5 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition hover:bg-white"
          >
            Volunteer
          </Link>
          <Link
            to="/donate"
            className="rounded-full border border-secondary/40 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-secondary transition hover:bg-secondary/10"
          >
            Donate
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default About;

