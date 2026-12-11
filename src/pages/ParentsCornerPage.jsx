import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useModal } from '../context/ModalContext';
import Faq from '../components/ui/Faq';
import Reveal, { SplitText } from '../components/common/Motion';
import '../../css/ParentsCornerPage.css';

const TOPIC_GUIDES = [
  {
    id: 'speech-guide',
    number: '01',
    icon: 'bi-chat-heart',
    tag: 'Communication',
    tabLabel: 'Speech & Communication',
    title: 'Building communication through everyday moments',
    description:
      'Talk about what you are doing together, name familiar objects, read picture books and give your child time to respond. Following their interests makes interactions natural and enjoyable.',
    tip: 'Try this at home: Describe what you see together during a walk or while playing.',
    img: '/assets/services/speech-clc.jpg',
    imgAlt: 'Therapist guiding a child in speech and communication play at CLC',
    concern: 'Speech & Communication',
  },
  {
    id: 'learning-guide',
    number: '02',
    icon: 'bi-puzzle',
    tag: 'Learning',
    tabLabel: 'Learning & Development',
    title: 'Making learning part of everyday play',
    description:
      'Simple puzzles, sorting games, matching activities and pretend play create natural opportunities to practise attention, memory, problem-solving and early learning skills.',
    tip: 'Try this at home: Sort everyday toys or blocks by colour, shape or size together.',
    img: '/assets/services/adhd-clc.jpg',
    imgAlt: 'Child practising attention and learning skills with a therapist at CLC',
    concern: 'Special Education',
  },
  {
    id: 'sensory-guide',
    number: '03',
    icon: 'bi-brightness-high',
    tag: 'Sensory',
    tabLabel: 'Sensory Development',
    title: 'Exploring the world through the senses',
    description:
      'Everyday experiences with textures, sounds and movement help children understand their surroundings. Always follow your child’s comfort and pace without forcing participation.',
    tip: 'Try this at home: Explore safe household textures—like kinetic sand, water or soft fabrics—together.',
    img: '/assets/services/sensory-clc.jpg',
    imgAlt: 'Child engaging in sensory tactile play with a therapist at CLC',
    concern: 'Occupational / Sensory',
  },
  {
    id: 'skills-guide',
    number: '04',
    icon: 'bi-stars',
    tag: 'Daily life',
    tabLabel: 'Everyday Skills',
    title: 'Encouraging independence one step at a time',
    description:
      'Invite your child to participate in everyday routines like dressing, eating and tidying up. Break each task into small, manageable steps and allow unhurried time to try.',
    tip: 'Try this at home: Let your child complete the last simple step when getting ready for school.',
    img: '/assets/services/ot-clc.jpg',
    imgAlt: 'Child building motor coordination and everyday skills at CLC',
    concern: 'Occupational / Sensory',
  },
];

const EVERYDAY_GUIDANCE = [
  {
    number: '01',
    title: 'Make time for connection',
    description:
      'Set aside a little uninterrupted time each day to play, talk or read together. Small moments of warmth matter most.',
    icon: 'bi-heart',
  },
  {
    number: '02',
    title: 'Celebrate small steps',
    description:
      'Notice your child’s effort as much as the outcome. Every child develops on their own timeline, and every step counts.',
    icon: 'bi-award',
  },
  {
    number: '03',
    title: 'Keep routines predictable',
    description:
      'Simple, consistent daily routines help children know what comes next and feel calmer through transitions.',
    icon: 'bi-calendar-check',
  },
];

const BLOG_ARTICLES = [
  {
    tag: 'Speech & Communication',
    title: 'Early Signs of Speech Delay & How Parents Can Help at Home',
    readTime: '4 min read',
    summary:
      'Practical ways to encourage first words, joint attention and back-and-forth conversation during daily routines.',
  },
  {
    tag: 'Behaviour & Habits',
    title: 'Managing Screen Time & Mobile Habits in Young Children',
    readTime: '5 min read',
    summary:
      'Step-by-step routines to replace passive screen time with interactive play, movement and family bonding.',
  },
  {
    tag: 'School Readiness',
    title: 'Preparing Neurodiverse Learners for Mainstream Classrooms',
    readTime: '6 min read',
    summary:
      'Understanding sensory comfort, classroom transitions, shadow teacher support and pre-academic readiness.',
  },
];

const PARENT_WEBINARS = [
  {
    status: 'Parent Workshop',
    title: 'Understanding Sensory Processing & Everyday Meltdowns',
    schedule: 'Monthly Interactive Session · Online & At Centres',
    speaker: 'Dr. Sumit Shinde & CLC Clinical Team',
  },
  {
    status: 'Awareness Series',
    title: 'Positive Parenting for Stubborn Behaviour & Emotional Regulation',
    schedule: 'Weekend Parent Q&A · Open to All Families',
    speaker: 'CLC Behavioural & Counselling Team',
  },
];

const PARENT_RESOURCES = [
  {
    icon: 'bi-journal-check',
    title: 'Milestone & Observation Checklist',
    desc: 'A simple age-wise guide to notice speech, motor, sensory and social milestones before your consultation.',
  },
  {
    icon: 'bi-clock-history',
    title: 'Visual Daily Routine Guide',
    desc: 'Easy picture-based morning, study and bedtime routine ideas you can adapt for calmer transitions at home.',
  },
  {
    icon: 'bi-house-heart',
    title: '15-Minute Home Play Ideas',
    desc: 'Screen-free games therapists recommend for building attention, language and parent-child connection.',
  },
];

const PARENT_FAQS = [
  {
    q: 'How do I know if my child needs professional support?',
    a: 'If you have questions about your child’s communication, learning, behaviour, sensory responses or everyday independence, an early discussion with a specialist can give you clarity and peace of mind.',
  },
  {
    q: 'Do all children develop at the same pace?',
    a: 'No. Every child develops at their own pace. General milestones are helpful reference points, but understanding your child’s individual strengths and needs matters most.',
  },
  {
    q: 'How can I support my child at home?',
    a: 'Everyday talking, reading, shared play and predictable routines create meaningful learning opportunities. After every CLC session, our therapists share simple activities suited to your child.',
  },
  {
    q: 'Are parents involved in the therapy process?',
    a: 'Yes. Parent partnership is central to our approach. Every 40-minute session ends with a debrief so you know what we worked on and how to carry it over at home.',
  },
];

export default function ParentsCornerPage() {
  const { openBooking, openVideo } = useModal();
  const [activeTopicId, setActiveTopicId] = useState(TOPIC_GUIDES[0].id);
  const [activeResourceTab, setActiveResourceTab] = useState('articles');

  const activeTopic =
    TOPIC_GUIDES.find((t) => t.id === activeTopicId) || TOPIC_GUIDES[0];

  return (
    <main id="main" className="parents-corner-page">
      {/* Page hero */}
      <section className="hero hero--page">
        <div className="hero__bg" style={{ top: 0 }} aria-hidden="true">
          <div
            className="hero__bg-img"
            style={{
              backgroundImage: "url('/assets/centre/centre-4.jpg')",
              backgroundPosition: 'center 30%',
              backgroundSize: 'cover',
            }}
          ></div>
        </div>
        <div className="hero__shapes" aria-hidden="true">
          <span className="shape shape--1"></span>
          <span className="shape shape--2"></span>
        </div>
        <div className="container position-relative">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">Parents&apos; Corner</span>
          </nav>
          <p className="hero__note">A Space for Parents</p>
          <h1>
            {'Every little step is a big part of growing'.split(' ').map((w, i) => (
              <React.Fragment key={i}>
                <span className="w" style={{ '--i': i }}>{w}</span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero__lead">
            Practical guidance, everyday home ideas, parent workshops and reassurance for your child’s developmental journey.
          </p>
          <div className="hero__actions">
            <a href="#parent-guides" className="btn btn-clc btn-lg-clc">
              Explore guides<i className="bi bi-arrow-down ms-2"></i>
            </a>
            <button
              type="button"
              className="btn btn-clc-outline btn-hero-outline btn-lg-clc"
              onClick={() => openBooking()}
            >
              Talk to our team
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Topic Guides */}
      <section id="parent-guides" className="section section--white">
        <div className="container">
          <Reveal className="section-head">
            <SplitText text="What would you like to explore?" as="h2" />
            <p>
              Select a developmental area below to see practical guidance and simple activities you can try at home.
            </p>
          </Reveal>

          <div className="program-tabs" role="tablist" aria-label="Parent guidance topics">
            {TOPIC_GUIDES.map((topic) => {
              const isActive = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`program-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveTopicId(topic.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="parentTopicPill"
                      className="program-tab__pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="program-tab__label">
                    <span className="program-tab__code">
                      <i className={`bi ${topic.icon}`} aria-hidden="true"></i>
                    </span>
                    {topic.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTopic.id}
              className="parent-guide-spotlight"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="parent-guide-spotlight__media">
                <img
                  src={activeTopic.img}
                  alt={activeTopic.imgAlt}
                  style={{ objectPosition: 'center 20%' }}
                />
                <span className="parent-guide-spotlight__badge">{activeTopic.tag}</span>
              </div>

              <div className="parent-guide-spotlight__body">
                <span className="parent-guide-spotlight__num">
                  Guide {activeTopic.number}
                </span>
                <h3>{activeTopic.title}</h3>
                <p className="parent-guide-spotlight__desc">{activeTopic.description}</p>

                <div className="parent-guide-spotlight__tip">
                  <i className="bi bi-lightbulb" aria-hidden="true"></i>
                  <span>{activeTopic.tip}</span>
                </div>

                <div className="parent-guide-spotlight__actions">
                  <button
                    type="button"
                    className="btn btn-clc btn-sm"
                    onClick={() => openBooking(activeTopic.concern)}
                  >
                    Ask a specialist
                  </button>
                  <button
                    type="button"
                    className="btn btn-clc-outline btn-sm"
                    onClick={() => openVideo('D1gxGckdo4c')}
                  >
                    <i className="bi bi-play-circle me-2" aria-hidden="true"></i>
                    Watch parent session
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Everyday Guidance + Parent Consultation Photo */}
      <section className="section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center mb-5">
            <Reveal variant="left" className="col-lg-5">
              <div className="about-frame" style={{ aspectRatio: '4 / 5' }}>
                <img
                  src="/assets/centre/parent-guidance-session.jpg"
                  alt="Parent consulting one-on-one with a CLC specialist"
                  className="w-100 h-100 object-fit-cover"
                  style={{ objectPosition: 'center top' }}
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal variant="right" className="col-lg-7">
              <div className="section-head mb-4">
                <SplitText text="Simple ways to support your child every day" as="h2" />
                <p>
                  Support does not always begin with big changes. Calm, consistent everyday moments build lasting confidence.
                </p>
              </div>

              <div className="row g-3">
                {EVERYDAY_GUIDANCE.map((item) => (
                  <div className="col-12" key={item.number}>
                    <motion.article
                      className="parent-daily-row"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="parent-daily-row__ico">
                        <i className={`bi ${item.icon}`} aria-hidden="true"></i>
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </motion.article>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Insights, Workshops & Home Resources (Animated Tabs) */}
      <section id="parent-resources" className="section section--white">
        <div className="container">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <Reveal className="section-head mb-0">
              <SplitText text="Articles, workshops & home guides" as="h2" />
              <p>Helpful reading, interactive sessions and simple tools from our clinical team.</p>
            </Reveal>

            <div className="centres-tabs" role="tablist" aria-label="Parent resources categories">
              {[
                { id: 'articles', label: 'Articles' },
                { id: 'workshops', label: 'Workshops' },
                { id: 'guides', label: 'Home Guides' },
              ].map((tab) => {
                const isActive = activeResourceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`centres-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActiveResourceTab(tab.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="parentResourcePill"
                        className="centres-tab__pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="centres-tab__label">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeResourceTab === 'articles' && (
              <motion.div
                key="articles"
                className="row g-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {BLOG_ARTICLES.map((article) => (
                  <div className="col-md-4" key={article.title}>
                    <article className="tile p-4 h-100 d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="badge bg-danger-subtle text-danger rounded-pill">{article.tag}</span>
                        <span className="small text-muted">{article.readTime}</span>
                      </div>
                      <h3 className="h5 mb-2">{article.title}</h3>
                      <p className="text-muted small mb-3 flex-grow-1">{article.summary}</p>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => openBooking('General Screening')}
                      >
                        Ask a specialist
                      </button>
                    </article>
                  </div>
                ))}
              </motion.div>
            )}

            {activeResourceTab === 'workshops' && (
              <motion.div
                key="workshops"
                className="row g-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {PARENT_WEBINARS.map((webinar) => (
                  <div className="col-md-6" key={webinar.title}>
                    <article className="tile p-4 h-100 d-flex flex-column">
                      <span className="badge bg-danger-subtle text-danger align-self-start rounded-pill mb-2">
                        {webinar.status}
                      </span>
                      <h3 className="h5 mb-2">{webinar.title}</h3>
                      <p className="small text-muted mb-1">
                        <i className="bi bi-calendar-event me-2" aria-hidden="true"></i>
                        {webinar.schedule}
                      </p>
                      <p className="small text-muted mb-3">
                        <i className="bi bi-person-badge me-2" aria-hidden="true"></i>
                        {webinar.speaker}
                      </p>
                      <div className="mt-auto">
                        <a
                          href={`https://wa.me/919004460650?text=${encodeURIComponent(
                            `Hello CLC Team, I would like to register for the parent workshop: ${webinar.title}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-clc btn-sm"
                        >
                          <i className="bi bi-whatsapp me-2" aria-hidden="true"></i>
                          Register on WhatsApp
                        </a>
                      </div>
                    </article>
                  </div>
                ))}
              </motion.div>
            )}

            {activeResourceTab === 'guides' && (
              <motion.div
                key="guides"
                className="row g-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {PARENT_RESOURCES.map((res) => (
                  <div className="col-md-4" key={res.title}>
                    <article className="tile p-4 h-100 d-flex flex-column">
                      <div className="bento-model-card__ico mb-3">
                        <i className={`bi ${res.icon}`} aria-hidden="true"></i>
                      </div>
                      <h3 className="h5 mb-2">{res.title}</h3>
                      <p className="text-muted small mb-3 flex-grow-1">{res.desc}</p>
                      <a
                        href={`https://wa.me/919004460650?text=${encodeURIComponent(
                          `Hello CLC Team, please share the ${res.title} resource.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-clc-outline btn-sm align-self-start"
                      >
                        <i className="bi bi-whatsapp me-2" aria-hidden="true"></i>
                        Request on WhatsApp
                      </a>
                    </article>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Parent FAQs */}
      <section className="section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <Reveal variant="left" className="col-lg-5 faq-aside-col">
              <div className="faq-aside">
                <span className="faq-aside__eyebrow">You&apos;re Not Alone</span>
                <h2>Common questions from parents</h2>
                <p className="faq-aside__lead">
                  Clear, reassuring answers when you’re wondering what the right next step is for your child.
                </p>
                <div className="faq-support-card">
                  <strong>Want to speak with a specialist?</strong>
                  <p>
                    Our care team is happy to listen to your observations and guide you to the right evaluation.
                  </p>
                  <div className="faq-support-card__actions">
                    <button
                      type="button"
                      className="btn btn-clc"
                      onClick={() => openBooking()}
                    >
                      Book an evaluation
                    </button>
                    <a
                      href="https://wa.me/919004460650?text=Hello%20CLC%20Team,%20I%20would%20like%20to%20ask%20a%20question%20about%20my%20child."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-clc-outline"
                    >
                      <i className="bi bi-whatsapp me-2" aria-hidden="true"></i>
                      WhatsApp us
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" className="col-lg-7">
              <Faq items={PARENT_FAQS} numbered />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
