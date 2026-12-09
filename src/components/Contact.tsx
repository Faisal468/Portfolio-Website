import { useState } from 'react';
import { Github, Linkedin, Twitter, Video } from 'lucide-react';
import VideoCall from './VideoCall';

const ENDPOINT = 'https://formsubmit.co/ajax/mfaisalhussain468@gmail.com';

const send = (body: Record<string, string>) =>
  fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...body, _template: 'table', _captcha: 'false' }),
  });

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [roomName, setRoomName] = useState('');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await send({ ...form, subject: 'Message from portfolio' });
      if (!res.ok) throw new Error(String(res.status));
      setForm({ name: '', email: '', message: '' });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const startCall = () => {
    const room = `ConnectWithFaisal-${Math.random().toString(36).substring(7)}`;
    const name = form.name || 'Guest User';
    send({
      name,
      subject: 'Incoming Video Call Request',
      message: `User "${name}" has requested a video call.\n\nJoin the meeting here:\nhttps://meet.jit.si/${room}`,
    }).catch(console.error); // the call should still open if the email fails
    setRoomName(room);
  };

  return (
    <section id="contact" className="section">
      <div className="wrap grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="h2">Let's work together</h2>
          <p className="prose mb-8">Tell me about the project or the role. I reply within a day or two.</p>
          <dl className="sans space-y-2">
            <div><dt className="sr-only">Email</dt><dd><a className="link text-xl" href="mailto:mfaisalhussain468@gmail.com">mfaisalhussain468@gmail.com</a></dd></div>
            <div><dt className="sr-only">Phone</dt><dd><a className="link text-xl" href="tel:+923000579453">+92 300 0579453</a></dd></div>
          </dl>
          <div className="flex gap-5 mt-8">
            <a aria-label="GitHub" className="hover:text-[var(--cobalt)]" href="https://github.com/Faisal468"><Github /></a>
            <a aria-label="LinkedIn" className="hover:text-[var(--cobalt)]" href="https://www.linkedin.com/in/faisal441900/"><Linkedin /></a>
            <a aria-label="X" className="hover:text-[var(--cobalt)]" href="https://x.com/TwetbyFaisal"><Twitter /></a>
          </div>
          <button onClick={startCall} className="btn mt-10"><Video size={18} /> Start a video call</button>
        </div>

        <form onSubmit={submit} className="sans space-y-6">
          <label className="block">Name<input name="name" required value={form.name} onChange={onChange} autoComplete="name" /></label>
          <label className="block">Email<input name="email" type="email" required value={form.email} onChange={onChange} autoComplete="email" /></label>
          <label className="block">Message<textarea name="message" required rows={5} value={form.message} onChange={onChange} /></label>
          <button className="btn btn-solid" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status" className="min-h-6">
            {status === 'sent' && 'Message sent. Thanks, I will reply soon.'}
            {status === 'error' && 'Could not send. Email me directly at mfaisalhussain468@gmail.com.'}
          </p>
        </form>
      </div>

      {roomName && <VideoCall roomName={roomName} displayName={form.name || 'Guest User'} onClose={() => setRoomName('')} />}
    </section>
  );
};

export default Contact;
