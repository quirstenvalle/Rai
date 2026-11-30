import { useEffect, useRef, useState } from "react";
import "./App.css";

const memories = [
  {
    image: "/images/931970672_30610618211861215_7726532660970405571_n.jpg",
    alt: "A close-up selfie together at night.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/931998015_4580733715531728_2298512963500539586_n.jpg",
    alt: "A seaside photo together among the rocks.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/939351624_1040578689076550_625334708250297012_n.jpg",
    alt: "A close-up selfie together indoors.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/932488701_1867183991071727_4361080355552773183_n.jpg",
    alt: "A close-up selfie together while traveling.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/933466625_2459133141281584_7633001402325304705_n.jpg",
    alt: "Standing together with bouquets.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/934299980_1622793729171579_4862114492136708171_n.jpg",
    alt: "A candid moment while browsing in a shop.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/936676625_1459893192967204_8229317391886753623_n.jpg",
    alt: "A quiet moment by the sea.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/937691840_4670616653261420_5575169123590050185_n.jpg",
    alt: "Looking out at the sea from the rocks.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/938140320_1130798846429132_588108303966950842_n.jpg",
    alt: "A close-up selfie together indoors.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/938518737_1127003493437561_8442011825301963355_n.jpg",
    alt: "A photo together by the seaside.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
  {
    image: "/images/939458652_2611697122638427_8825046078256345665_n.jpg",
    alt: "A smiling selfie together.",
    date: "[Add a date]",
    caption: "[Add a memory title]",
    note: "[Add a little detail about this moment.]",
  },
];

const storyMoments = [
  {
    date: "[A date or season]",
    title: "How we met",
    copy: "[Write a few lines about how your story began.]",
  },
  {
    date: "[A date or season]",
    title: "A favorite memory",
    copy: "[Describe a moment together that you want to remember.]",
  },
  {
    date: "[A date or season]",
    title: "A little thing I love",
    copy: "[Add a small detail about her that makes you smile.]",
  },
  {
    date: "[A date or season]",
    title: "More pages ahead",
    copy: "[Add a hope or a favorite moment still to come.]",
  },
];

const reasons = [
  {
    icon: "✧",
    title: "[Something you appreciate]",
    copy: "[Write what you appreciate about her here.]",
  },
  {
    icon: "☼",
    title: "[A quality you admire]",
    copy: "[Add a detail that makes this feel personal to her.]",
  },
  {
    icon: "♡",
    title: "[One of her little things]",
    copy: "[Write a small thing about her that makes you smile.]",
  },
];

function LilyPhoto({
  className = "",
  src = "/images/lily-pink-cutout.png",
  loading = "lazy",
  fetchPriority,
}) {
  return (
    <img
      className={`lily-photo ${className}`}
      src={src}
      alt=""
      aria-hidden="true"
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
}

function App() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [messageVisible, setMessageVisible] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document
        .querySelectorAll(".reveal")
        .forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedMemory) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedMemory(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus();
    };
  }, [selectedMemory]);

  const goTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const goToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const replay = () => {
    setLetterOpen(false);
    setMessageVisible(false);
    setSelectedMemory(null);
    goToTop();
  };

  return (
    <main>
      <div className="petal-field" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span
            className="floating-petal"
            key={index}
            style={{
              "--petal-left": `${index % 2 === 0 ? index + 2 : 95 + index * 0.3}%`,
              "--petal-delay": `${(index % 6) * -1.7}s`,
              "--petal-duration": `${13 + (index % 5) * 2}s`,
              "--petal-size": `${12 + (index % 3) * 2}px`,
              "--petal-crop-x": `${[-80, -180, -45, -220, -135][index]}px`,
              "--petal-crop-y": `${[-70, -60, -125, -130, -160][index]}px`,
            }}
          >
            <LilyPhoto className="petal-photo" />
          </span>
        ))}
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="A little something, home">
          <LilyPhoto className="brand-flower" loading="eager" />
          <span>a little something</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#memories">Memories</a>
          <a href="#story">Our story</a>
          <a href="#letter">A note for you</a>
          <a href="#reasons">The little things</a>
        </nav>
        <a className="header-note" href="#question">
          just because <span>♡</span>
        </a>
      </header>

      <section className="hero" id="home">
        <LilyPhoto
          className="hero-wash"
          src="/images/932115059_1666246631663652_5479248103298424505_n.jpg"
          loading="eager"
          fetchPriority="high"
        />
        <LilyPhoto className="hero-lily hero-lily-one" loading="eager" />
        <span className="hero-sparkle sparkle-one" aria-hidden="true">
          ✦
        </span>
        <span className="hero-sparkle sparkle-two" aria-hidden="true">
          ✧
        </span>
        <span className="hero-sparkle sparkle-three" aria-hidden="true">
          ·
        </span>
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> made with a little extra care <span />
          </p>
          <h1>
            A little something
            <br /> <em>for you my love.</em>
          </h1>
          <p className="hero-subtitle">
            I made something special just for you.
          </p>
          <p className="hero-description">
            A few favorite thoughts, a little note, and a reminder that you make
            the everyday feel lovely.
          </p>
          <button
            className="button button-primary"
            type="button"
            onClick={() => goTo("memories")}
          >
            Open my surprise <span aria-hidden="true">↓</span>
          </button>
          <span className="hero-footnote">Rai</span>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>for you</span>
          <span className="stamp-heart">♡</span>
          <span>with love</span>
        </div>
        <div className="hero-bottom-note" aria-hidden="true">
          <span className="small-line" /> A LITTLE GIFT, FROM ME TO YOU{" "}
          <span className="small-line" />
        </div>
      </section>

      <section className="memories section-pad" id="memories">
        <div className="section-heading reveal">
          <p className="eyebrow">01 &nbsp; / &nbsp; a few little moments</p>
          <h2>
            For the <em>memory book</em>
          </h2>
          <p>
            Some moments are worth keeping close. Here are a few pages from our
            little story.
          </p>
        </div>
        <div className="gallery-grid">
          {memories.map((memory, index) => (
            <article
              className={`memory-card memory-card-${index + 1} reveal`}
              key={memory.image}
            >
              <button
                type="button"
                className="memory-image-button"
                onClick={() => setSelectedMemory(memory)}
                aria-label={`View larger: ${memory.caption}`}
              >
                <img
                  src={memory.image}
                  alt={memory.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="image-zoom" aria-hidden="true">
                  ↗
                </span>
              </button>
              <div className="memory-caption">
                <div>
                  <p className="memory-date">{memory.date}</p>
                  <h3>{memory.caption}</h3>
                  <p>{memory.note}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <LilyPhoto className="gallery-lily gallery-lily-one" />
        <LilyPhoto className="gallery-lily gallery-lily-two" />
        <p className="gallery-hint">
          <span>✦</span> Add dates, captions, and little notes by editing the
          memories list in <code>src/App.jsx</code>.
        </p>
      </section>

      <section className="story-section section-pad" id="story">
        <LilyPhoto className="story-lily story-lily-one" />
        <div className="section-heading reveal">
          <p className="eyebrow">02 &nbsp; / &nbsp; the story so far</p>
          <h2>
            Our story, <em>in little moments</em>
          </h2>
          <p>
            A few blank pages for the moments and details only you can fill in.
          </p>
        </div>
        <ol className="story-timeline">
          {storyMoments.map((moment, index) => (
            <li
              className={`story-moment story-moment-${index + 1} reveal`}
              key={moment.title}
            >
              <span className="story-marker" aria-hidden="true" />
              <div className="story-note">
                <p className="story-date">{moment.date}</p>
                <h3>{moment.title}</h3>
                <p>{moment.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="letter-section section-pad" id="letter">
        <div className="section-heading reveal">
          <p className="eyebrow">03 &nbsp; / &nbsp; a little note</p>
          <h2>
            A letter, <em>just for you</em>
          </h2>
          <p>No big speech. Just a few words I wanted you to have.</p>
        </div>
        <div className={`letter-layout ${letterOpen ? "letter-is-open" : ""}`}>
          <div className="envelope-wrap">
            <LilyPhoto className="letter-lily letter-lily-one" />
            <LilyPhoto className="letter-lily letter-lily-two" />
            <div className="envelope" aria-hidden="true">
              <div className="envelope-back" />
              <div
                className="letter-paper"
                id="surprise-letter"
                aria-hidden={!letterOpen}
              >
                <span className="letter-date">A little note</span>
                <p>Dear [her name],</p>
                <p>
                  I've been wanting to tell you that I'm really glad to know
                  you. [Add a specific thing you appreciate about her.]
                </p>
                <p>
                  I hope this little note gives you a reason to smile today.
                  Here's to more lovely moments, whenever they come.
                </p>
                <p className="letter-signoff">
                  With a smile, <br />
                  <em>[your name]</em>
                </p>
              </div>
              <div className="envelope-front" />
              <div className="envelope-flap" />
              <span className="envelope-seal">♡</span>
            </div>
            <button
              className="button button-outline letter-button"
              type="button"
              aria-expanded={letterOpen}
              aria-controls="surprise-letter"
              onClick={() => setLetterOpen((open) => !open)}
            >
              {letterOpen ? "Fold the note back" : "Open your little note"}{" "}
              <span aria-hidden="true">{letterOpen ? "↑" : "♡"}</span>
            </button>
          </div>
          <div className="letter-aside reveal">
            <span className="aside-mark" aria-hidden="true">
              “
            </span>
            <p>Some things are easier to write down. This is one of them.</p>
            <LilyPhoto className="aside-lily" />
          </div>
        </div>
      </section>

      <section className="reasons-section section-pad" id="reasons">
        <div className="section-heading reveal">
          <p className="eyebrow">04 &nbsp; / &nbsp; things worth celebrating</p>
          <h2>
            The little things <em>about you</em>
          </h2>
          <p>
            A few things I appreciate — and there are plenty more where these
            came from.
          </p>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <article
              className={`reason-card reveal reason-card-${index + 1}`}
              key={reason.title}
            >
              <span className="reason-icon" aria-hidden="true">
                {reason.icon}
              </span>
              <span className="reason-number">0{index + 1}</span>
              <h3>{reason.title}</h3>
              <p>{reason.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="question-section section-pad" id="question">
        <div className="question-card reveal">
          <LilyPhoto className="question-lily" />
          <p className="eyebrow">05 &nbsp; / &nbsp; one last little thing</p>
          <h2>
            Can I tell you <em>something?</em>
          </h2>
          <p className="question-copy">
            No pressure, no big reveal. Just a little something I wanted you to
            know.
          </p>
          <button
            className="button button-primary"
            type="button"
            aria-expanded={messageVisible}
            onClick={() => setMessageVisible((visible) => !visible)}
          >
            {messageVisible ? "That was the something" : "Tell me"}{" "}
            <span aria-hidden="true">{messageVisible ? "♡" : "→"}</span>
          </button>
          <div
            className={`heartfelt-message ${messageVisible ? "message-visible" : ""}`}
            aria-live="polite"
          >
            <span>♡</span>
            <p>
              I think you're wonderful. I'm happy to know you, and I hope today
              gives you a reason to smile.
            </p>
          </div>
        </div>
      </section>

      <footer className="final-section">
        <LilyPhoto className="footer-lily footer-lily-left" />
        <LilyPhoto className="footer-lily footer-lily-right" />
        <span className="footer-sparkle footer-sparkle-one" aria-hidden="true">
          ✧
        </span>
        <span className="footer-sparkle footer-sparkle-two" aria-hidden="true">
          ✦
        </span>
        <p className="eyebrow">and that's my little surprise</p>
        <h2>
          Keep being <em>your lovely self.</em>
        </h2>
        <p>Thanks for being exactly who you are. That's more than enough.</p>
        <div className="footer-actions">
          <button
            className="button button-light"
            type="button"
            onClick={replay}
          >
            Replay the experience <span aria-hidden="true">↻</span>
          </button>
          <button
            className="button button-footer-outline"
            type="button"
            onClick={goToTop}
          >
            Back to the top <span aria-hidden="true">↑</span>
          </button>
        </div>
        <span className="footer-signoff">made with a warm heart &nbsp;♡</span>
      </footer>

      {selectedMemory ? (
        <div
          className="lightbox"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedMemory(null);
          }}
        >
          <div
            className="lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={selectedMemory.caption}
          >
            <button
              ref={closeButtonRef}
              className="lightbox-close"
              type="button"
              onClick={() => setSelectedMemory(null)}
              aria-label="Close image"
            >
              ×
            </button>
            <img src={selectedMemory.image} alt={selectedMemory.alt} />
            <p>{selectedMemory.caption}</p>
            <p className="lightbox-note">{selectedMemory.note}</p>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default App;
