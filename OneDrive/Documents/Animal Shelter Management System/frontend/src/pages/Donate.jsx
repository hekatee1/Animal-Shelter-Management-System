import DonationForm from '../components/forms/DonationForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { formatCurrency } from '../utils/formatters.js';
import donationImage from '../assets/donation_page.jpg';
import esewaQr from '../assets/qr_esewa.jpg';
import fonepayQr from '../assets/qr_fonepay.jpg';

const fundingNeeds = [
  { title: 'Monthly Medical Supplies', amount: 150000, description: 'Vaccines, antibiotics, dressings, IV fluids.' },
  { title: 'Emergency Surgeries Fund', amount: 200000, description: 'Orthopedic and life-saving operations.' },
  {
    title: 'Nutrition & Foster Care',
    amount: 250000,
    description: 'Daily food needs, therapeutic diets, and foster support.',
  },
];

const Donate = () => (
  <div className="container mx-auto space-y-12 px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeader
      eyebrow="Donate"
      title="Your generosity fuels every rescue"
      subtitle="Use the payment options below, then submit the confirmation form so we can record your donation."
      align="left"
    />
    <div className="grid gap-10 lg:grid-cols-[1fr,1fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-primary">HOW TO DONATE</h3>
          <ol className="mt-4 space-y-3 text-sm text-slate-700">
            <li>
              <strong>Step 1:</strong> Send your donation using one of the payment options below.
            </li>
            <li>
              <strong>Step 2:</strong> Submit the confirmation form so we can record your donation and send a receipt.
            </li>
          </ol>
        </div>
        <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-primary">PAYMENT OPTIONS</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex h-full flex-col rounded-2xl border border-primary/10 bg-secondary p-5">
              <h4 className="text-lg font-semibold text-primary">Fonepay (Bank Transfer)</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Bank name:</strong> Sriz Rescue Animal Nepal
                </li>
                <li>
                  <strong>Account number:</strong> 2222020002380521
                </li>
                <li>
                  <strong>Branch/Location:</strong> Kathmandu MP
                </li>
              </ul>
              <div className="mt-auto rounded-xl border border-primary/10 bg-white p-3 shadow-sm">
                <img
                  src={fonepayQr}
                  alt="Fonepay QR code"
                  className="aspect-square w-full rounded-lg object-contain"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex h-full flex-col rounded-2xl border border-primary/10 bg-secondary p-5">
              <h4 className="text-lg font-semibold text-primary">eSewa</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Name:</strong> Sriz Rescue Animal Nepal
                </li>
                <li>
                  <strong>Account number:</strong> 9841344997
                </li>
              </ul>
              <div className="mt-auto rounded-xl border border-primary/10 bg-white p-3 shadow-sm">
                <img
                  src={esewaQr}
                  alt="eSewa QR code"
                  className="aspect-square w-full rounded-lg object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
        <DonationForm />
      </div>
      <div className="space-y-6">
        <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-sm">
          <img
            src={donationImage}
            alt="Rescue team caring for animals"
            className="mb-6 h-56 w-full rounded-2xl object-cover shadow-sm"
            loading="lazy"
          />
          <h3 className="text-xl font-semibold text-primary">WHERE YOUR DONATION GOES</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Your donation powers every aspect of our life-saving mission. From emergency surgeries and ongoing medical treatments to nutritional care, staff salaries, and adoption programs, we maintain complete financial transparency. Operating a shelter of this scale demands significant resources: daily feeding of 400+ animals requires one full sack of rice per day and 500 kg of meat weekly, while our professional veterinary team and care staff ensure 24/7 attention. Every rupee is accounted for, invested wisely, and directed where it matters most—saving lives.
          </p>
          <ul className="mt-6 space-y-4 text-sm text-slate-700">
            {fundingNeeds.map((need) => (
              <li
                key={need.title}
                className="rounded-2xl border border-primary/5 bg-secondary p-6 transition hover:border-primary/30"
              >
                <h4 className="text-lg font-semibold text-primary">{need.title}</h4>
                <p className="mt-2 text-sm text-slate-500">Monthly need: {formatCurrency(need.amount)}</p>
                <p className="mt-2 leading-relaxed">{need.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default Donate;
