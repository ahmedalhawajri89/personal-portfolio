import Icon from './Icons';

/* Price and payment: the questions a client asks before writing, answered
   plainly. How the work goes, stage by stage, is told once, in Process.

   Only terms Ahmed has confirmed are stated as terms: a fixed price set once
   the scope is agreed, and payment by stages. Everything else is "agreed in
   the proposal". */
export default function Together({ t, whatsapp, rtl }) {
  return (
    <div className="wt-faq">
      <div>
        <h3 className="wt-faq-h">{t.faqH}</h3>
        <div className="wt-acts">
          <a href="#contact" className="btn btn-primary" data-magnetic>{t.cta} <Icon name={rtl ? 'arrowLeft' : 'arrowRight'} size={16} /></a>
          <a href={whatsapp} className="btn btn-ghost" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} />{t.wa}</a>
        </div>
      </div>
      <div className="wt-qs">
        {t.faq.map((f, i) => (
          <details key={f.q} className="wt-q" open={i === 0}>
            <summary>{f.q}<Icon name="plus" size={18} /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
