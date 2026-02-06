import { useEffect, useState } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import { fetchMessages } from '../../services/emergencyMessageService.js';
import { formatDate } from '../../utils/formatters.js';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        setLoading(true);
        const data = await fetchMessages();
        setMessages(data);
      } catch (error) {
        console.error('Failed to load contact messages', error);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Contact"
        title="Contact messages"
        subtitle="Messages submitted from the contact form."
        align="left"
      />
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
        {loading ? (
          <div className="rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-500">
            Loading contact messages...
          </div>
        ) : messages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-primary/20 bg-white p-10 text-center text-sm text-slate-500">
            No contact messages yet.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {messages.map((item) => (
              <div key={item._id} className="rounded-2xl border border-primary/10 bg-secondary p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-primary">{item.fullName}</p>
                    <p className="text-xs text-slate-500">{item.phone}</p>
                  </div>
                  <span className="text-xs text-slate-500">{formatDate(item.createdAt)}</span>
                </div>
                <p className="mt-3 text-sm text-slate-700">{item.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminMessages;
