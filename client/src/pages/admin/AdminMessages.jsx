import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle, Mail, Reply, Search, Trash2, X } from 'lucide-react';
import api from '../../lib/api';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [replyModal, setReplyModal] = useState(null);
  const [replyBody, setReplyBody] = useState('');

  const load = useCallback(async () => {
    try { const { data } = await api.get('/messages', { params: { search, status } }); setMessages(data.items); }
    catch (err) { toast.error(err.message); }
  }, [search, status]);

  useEffect(() => { load(); }, [load]);

  const toggleRead = async (id) => { await api.patch(`/messages/${id}/read`); load(); };
  const remove = async (id) => { if (!window.confirm('Delete this message?')) return; await api.delete(`/messages/${id}`); toast.success('Deleted'); load(); };

  const sendReply = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/messages/${replyModal._id}/reply`, { subject: `Re: ${replyModal.subject}`, replyBody });
      toast.success('Reply sent via email'); setReplyModal(null); setReplyBody(''); load();
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Messages Inbox</h1><p className="text-sm text-muted">Read, mark as read, and reply directly via email.</p></div>
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search sender, email, subject..." className="w-full pl-9 pr-3 py-2 rounded-xl border border-border bg-surface text-sm" />
        </div>
        <div className="flex gap-2">
          {['all', 'unread', 'read'].map((s) => (
            <button key={s} type="button" onClick={() => setStatus(s)} className={`px-3.5 py-2 rounded-xl text-xs font-medium capitalize ${status === s ? 'bg-primary text-white' : 'bg-surface border border-border text-muted'}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {messages.length === 0 ? <div className="bg-surface border border-border rounded-2xl p-10 text-center text-muted">No messages match your filter.</div> : messages.map((m) => (
          <div key={m._id} className={`bg-surface border rounded-2xl p-5 shadow-soft ${m.isRead ? 'border-border' : 'border-primary/40 ring-1 ring-primary/10'}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div><p className="font-semibold text-base flex items-center gap-2">{m.name}{!m.isRead && <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">New</span>}</p><p className="text-xs text-muted">{m.email} · {new Date(m.createdAt).toLocaleString()}</p></div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => toggleRead(m._id)} className="px-3 py-1.5 rounded-xl border border-border text-xs font-medium hover:bg-slate-50 inline-flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" />{m.isRead ? 'Mark Unread' : 'Mark Read'}</button>
                <button type="button" onClick={() => setReplyModal(m)} className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-medium hover:brightness-95 inline-flex items-center gap-1"><Reply className="w-3.5 h-3.5" /> Reply</button>
                <button type="button" onClick={() => remove(m._id)} className="p-1.5 rounded-xl border border-border hover:bg-red-50 text-error"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <p className="text-sm font-medium mt-3">{m.subject}</p>
            <p className="text-sm text-muted mt-1 whitespace-pre-line">{m.message}</p>
            {m.repliedAt && <p className="text-xs text-success mt-2 inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> Replied on {new Date(m.repliedAt).toLocaleDateString()}</p>}
          </div>
        ))}
      </div>
      {replyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl w-full max-w-lg p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4"><h2 className="text-lg font-bold">Reply to {replyModal.name}</h2><button type="button" onClick={() => setReplyModal(null)}><X className="w-5 h-5" /></button></div>
            <form onSubmit={sendReply} className="space-y-4">
              <textarea required rows={5} value={replyBody} onChange={(e) => setReplyBody(e.target.value)} placeholder="Write your reply..." className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" />
              <div className="flex justify-end"><button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium">Send Email Reply</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
