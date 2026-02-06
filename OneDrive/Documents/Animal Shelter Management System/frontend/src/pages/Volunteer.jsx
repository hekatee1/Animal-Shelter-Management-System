import VolunteerForm from '../components/forms/VolunteerForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

const Volunteer = () => (
  <div className="container mx-auto space-y-12 px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeader
      eyebrow="Volunteer"
      title="Join our rescue family"
      subtitle="From field rescues to digital storytelling, volunteers power every branch of Shree’s Animal Rescue Nepal."
      align="left"
    />
    <div className="grid gap-10 lg:grid-cols-[1fr,1fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-primary">Why volunteer with us?</h3>
          <ul className="mt-4 space-y-4 text-sm text-slate-700">
            {[
              'Training workshops on animal handling and first aid.',
              'Hands-on experience in rescues, clinic work, and rehabilitation.',
              'Letters of appreciation and volunteer hour certificates.',
              'Opportunities to lead outreach programs and adoption events.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm">
          <img
            src="/volunteer.jpg"
            alt="Volunteer helping rescued animals"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <VolunteerForm />
    </div>
  </div>
);

export default Volunteer;

