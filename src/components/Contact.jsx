import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import Field from './Field';
import Steps from './Steps';
import PageBand from './PageBand';
import useReveal from './useReveal';
import { SITE } from '../data/site';
import { User, Mail, Phone, Leaf, Pin, Store, Truck, Clock, Instagram, Check, Arrow } from './Icons';

const METHODS = [
  { value: 'Home delivery', label: 'Home delivery' },
  { value: 'Visit the store', label: 'Visit the store' },
  { value: 'Not sure yet', label: 'Not sure yet' },
];

const Contact = () => {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    plant: params.get('plant') || '',
    method: 'Not sure yet',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  useReveal();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const { store } = SITE;
  const hasStore = store.address || store.phone || store.hours;

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });
    // All details are put into ONE text, and sent under every common EmailJS field name
    // (message / comment ...), so they show up in the email whichever name your template uses.
    const details =
      `Message: ${form.message}\n` +
      `Phone: ${form.phone || '-'}\n` +
      `Plant: ${form.plant || '-'}\n` +
      `Delivery or store visit: ${form.method}`;
    try {
      await emailjs.send(
        SITE.emailjs.serviceId,
        SITE.emailjs.templateId,
        {
          // separate fields (use them in the EmailJS template as {{phone}}, {{plant}}, {{method}})
          name: form.name,
          email: form.email,
          phone: form.phone || '-',
          plant: form.plant || '-',
          method: form.method,
          // the full text, under the names templates usually use
          message: details,
          comment: details,
          comments: details,
          text: details,
          msg: details,
          user_message: details,
          // other common names
          from_name: form.name,
          user_name: form.name,
          from_email: form.email,
          user_email: form.email,
          reply_to: form.email,
          subject: `Contact Us: ${form.plant || 'New enquiry'} (${form.name})`,
        },
        SITE.emailjs.publicKey
      );
      setSent(true);
    } catch {
      setStatus({ type: 'err', text: `Could not send your message. Please try again or email us at ${SITE.email}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="page">
      <PageBand
        crumb="Contact"
        title="Contact us"
        text="Tell us which plants you like. We’ll talk with you, answer your questions, and then arrange delivery — or you can visit our store and see the plants in person."
        pics={['/img/1736600124564.webp', '/img/1735484977581.jpg', '/img/1735633107422.jpg']}
      />

      <div className="container">
        <Steps />

        <div className="contact">
          <div className="formcard reveal">
            {sent ? (
              <div className="sent">
                <span className="sent__icon"><Check width={30} height={30} /></span>
                <h2>Thank you, {form.name.split(' ')[0] || 'friend'}!</h2>
                <p>We received your message and will reply to you soon about your plant, delivery or your store visit.</p>
                <button className="btn btn-outline" onClick={() => { setSent(false); setForm({ ...form, message: '' }); }}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h2>Send us a message</h2>
                <p className="formcard__sub">We usually reply by email. Fields marked with * are required.</p>

                <div className="formrow">
                  <Field icon={User} label="Your name *" placeholder="Your name" value={form.name} onChange={set('name')} required autoComplete="name" />
                  <Field icon={Mail} label="Email *" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} required autoComplete="email" />
                </div>
                <div className="formrow">
                  <Field icon={Phone} label="Phone (optional)" type="tel" placeholder="Your phone number" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                  <Field icon={Leaf} label="Plant you are interested in" placeholder="e.g. Peace Lily" value={form.plant} onChange={set('plant')} />
                </div>

                <fieldset className="choices">
                  <legend>How would you like to get your plant?</legend>
                  <div>
                    {METHODS.map((m) => (
                      <label className="choice" key={m.value}>
                        <input type="radio" name="method" value={m.value} checked={form.method === m.value} onChange={set('method')} />
                        <span>{m.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="field">
                  <span className="field__label">Your message *</span>
                  <span className="field__box field__box--area">
                    <textarea rows="5" placeholder="Tell us what you are looking for, or ask about a plant…" value={form.message} onChange={set('message')} required />
                  </span>
                </label>

                {status.text && <div className="alert alert--err" role="alert">{status.text}</div>}
                <button className="btn btn-primary btn-block" disabled={sending}>{sending ? 'Sending…' : <>Send message <Arrow width={18} height={18} /></>}</button>
              </form>
            )}
          </div>

          <aside className="infocol">
            <div className="infocard reveal">
              <span className="infocard__icon"><Mail /></span>
              <div>
                <h3>Email us</h3>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </div>

            <div className="infocard reveal">
              <span className="infocard__icon"><Instagram /></span>
              <div>
                <h3>Follow our plants</h3>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                {' · '}
                <a href={SITE.pinterest} target="_blank" rel="noopener noreferrer">Pinterest</a>
              </div>
            </div>

            <div className="infocard infocard--hl reveal" id="store">
              <span className="infocard__icon"><Store /></span>
              <div>
                <h3>Visit our store</h3>
                <p>Not sure about a plant? Come and see it in person before you decide.</p>
                {hasStore ? (
                  <ul className="infolist">
                    {store.address && <li><Pin width={16} height={16} />{store.address}</li>}
                    {store.phone && <li><Phone width={16} height={16} /><a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a></li>}
                    {store.hours && <li><Clock width={16} height={16} />{store.hours}</li>}
                  </ul>
                ) : (
                  <p className="infocard__hint">Send us a message and we’ll share our store location and opening hours.</p>
                )}
                {store.mapLink && <a className="btn btn-primary btn-sm" href={store.mapLink} target="_blank" rel="noopener noreferrer">Open in Maps</a>}
              </div>
            </div>

            <div className="infocard reveal">
              <span className="infocard__icon"><Truck /></span>
              <div>
                <h3>Home delivery</h3>
                <p>Tell us the plants you want and your area. We’ll confirm the details and arrange delivery.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Contact;
