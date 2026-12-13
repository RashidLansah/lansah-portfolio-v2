import LinkArrow from './LinkArrow';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './FounderStudy.css';

const projects = {
  tikiti: {
    name: 'Tikiti', status: 'Live on iOS and web · Android closed testing',
    title: 'From finding an event to getting through the door',
    intro: 'I designed and built Tikiti for both sides of an event. A guest needs to know where to go and how to get in. An organiser needs to know who has paid and who has arrived.',
    url: 'https://www.gettikiti.com', action: 'Explore Tikiti', image: 'discover',
    alt: 'Tikiti Discover with circular event previews and a featured event',
    sections: [
      ['Discovery', 'How many events fit on a phone?', 'A large poster gives one event room to tell its story. It also pushes the next event off screen. I kept a prominent carousel for featured events and put smaller circular previews above it. As you scroll, the previews collapse into a stack to give the posters more space.'],
      ['Registration', 'Ask for an account at the point of commitment', 'Guests can browse without signing in. I moved sign-in to registration so people can decide whether an event is worth attending first. Free registration and paid checkout both lead to Tickets, where guests can retrieve their entry code.'],
      ['At the door', 'Test the handoff between guest and organiser', 'I tested registration, ticket retrieval and withdrawal with a free event, then ran a real GH₵1 payment through checkout. That exposed two competing navigation patterns after registration. I brought both confirmations into the same visual system so the next action stays familiar.']
    ]
  },
  tumren: {
    name: 'Tumren', status: 'Tamale pilot · Android closed testing',
    title: 'Who do you call when you need a plumber?',
    intro: 'A neighbour often knows someone. But a skilled artisan a few streets away can be invisible outside that circle. I started Tumren in Tamale, Ghana, to help people find local help and give artisans a place to show their work.',
    url: 'https://tumren.com', action: 'Visit the pilot', image: 'tumren',
    alt: 'Tumren onboarding screen with a carpenter and a separate sign-in route for invited artisans',
    sections: [
      ['Marketplace design', 'Start with one neighbourhood problem', 'A directory can look busy and still leave someone with a leaking tap stranded. I chose to start in Tamale and onboard artisans before opening bookings to everyone. The first question is whether someone nearby can actually take the job.'],
      ['Onboarding', 'One app, two different starting points', 'A customer wants to browse. An invited artisan needs to set up a profile. I gave the invitation its own entry point on the first screen so artisans can go straight to setup without navigating through the customer journey.'],
      ['Trust', 'Keep a request distinct from a booking', 'A customer can request a job, but the artisan still needs to accept it. The two sides need the same answer to one question: is someone coming? I’m testing that handoff while we help the first artisans add photos and describe their services.']
    ]
  }
};

export function FounderCard({ id }) {
  const p = projects[id];
  return <Link className={'founder-card ' + id} to={'/' + id + '-case-study'}>
    <div><strong>{p.name}</strong><span>Read case study<LinkArrow /></span></div>
    <small>Founder &amp; product designer · {id === 'tikiti' ? '2025' : '2026'}–present</small>
    <h3>{id === 'tikiti' ? 'Event discovery, payments and QR check-in' : 'Finding local artisans in Tamale'}</h3>
    <img src={'/images/founder/' + p.image + '.webp'} alt={p.alt} loading="lazy" />
  </Link>;
}

export default function FounderStudy({ id }) {
  const p = projects[id];
  const ticket = id === 'tikiti';
  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  return <main className={'founder-story ' + id}>
    <nav><Link to="/"><LinkArrow direction="back" size={16} />Lansah</Link><Link to="/work">All projects</Link></nav>
    <header><div><strong>{p.name} / Founder &amp; product designer</strong>
      <h1>{p.title}</h1><p>{p.intro}</p><small>{p.status}</small>
      <a href={p.url}>{p.action}<LinkArrow size={16} /></a></div>
      <img src={'/images/founder/' + p.image + '.webp'} alt={p.alt} /></header>
    {p.sections.map(([label,title,copy],i)=><React.Fragment key={label}>
      <section><strong>0{i+1} / {label}</strong><div><h2>{title}</h2><p>{copy}</p></div></section>
      {i===0 && <div className="founder-gallery">{(ticket ? [['finder','Event finder'],['discover','Featured events'],['clay','Event details']] : [['artisan','Carpenter'],['cleaner','Cleaner'],['electrician','Electrician']]).map(([name,alt])=><img key={name} loading="lazy" src={'/images/founder/'+name+'.webp'} alt={alt}/>)}</div>}
    </React.Fragment>)}
    {ticket ? <aside><div><strong>Product film · 32 seconds</strong><h2>1,600+ app downloads</h2><p>See the journey from discovery to a ticket on your phone.</p><a href="https://apps.apple.com/app/id6751210748">View on the App Store<LinkArrow size={16} /></a></div><video aria-label="Tikiti app walkthrough" controls playsInline preload="none" poster="/images/founder/poster.jpg" src="/images/founder/tikiti.mp4"/></aside>
      : <aside><div><strong>Next steps</strong><h2>What I’m watching in the pilot</h2><p>Can an artisan complete a profile unaided? Can a customer tell when a request is confirmed? I’ll use those observations to revise the flow before opening bookings to the public.</p><a href="https://tumren.com/#waitlist">Join the waitlist<LinkArrow size={16} /></a></div></aside>}
    <nav><Link to="/work"><LinkArrow direction="back" size={16} />All projects</Link><Link to={ticket ? '/tikiti-dashboard-case-study':'/tikiti-case-study'}>{ticket ? 'Tikiti for organisers':'Tikiti'}<LinkArrow direction="next" size={16} /></Link></nav>
  </main>;
}
