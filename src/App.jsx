import React, { useMemo, useState } from "react";

const books = [
  {
    id: 1,
    title: "The Shadow Prince",
    author: "Rina Kent",
    genre: "Fantasy",
    language: "English",
    rating: 4.7,
    progress: 65,
    chapter: 18,
    chapters: 27,
    cover: "https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=600&q=80",
    description: "When a kingdom falls, a prince with a secret power must rise from the shadows to save his people.",
    source: "Global Novel",
    external: false
  },
  {
    id: 2,
    title: "A Court of Mist and Fury",
    author: "Sarah J. Maas",
    genre: "Fantasy",
    language: "English",
    rating: 4.7,
    progress: 0,
    chapter: 0,
    chapters: 50,
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",
    description: "A fantasy adventure filled with courts, secrets and dangerous alliances.",
    source: "Global Novel",
    external: false
  },
  {
    id: 3,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Thriller",
    language: "English",
    rating: 4.6,
    progress: 100,
    chapter: 40,
    chapters: 40,
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80",
    description: "A psychological mystery surrounding a woman who refuses to speak after a shocking crime.",
    source: "Global Novel",
    external: false
  },
  {
    id: 4,
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Literary Fiction",
    language: "English",
    rating: 4.8,
    progress: 25,
    chapter: 6,
    chapters: 24,
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    description: "Between life and death there is a library, and within that library, another life.",
    source: "Global Novel",
    external: false
  }
];

const externalBooks = [
  {
    id: 101,
    title: "The Wandering Inn",
    author: "pirateaba",
    genre: "Fantasy",
    language: "English",
    rating: 4.8,
    source: "Authorized Web Source",
    cover: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80",
    description: "A web serial discovered through an authorized external source.",
    url: "https://wanderinginn.com/"
  },
  {
    id: 102,
    title: "Project Gutenberg Classics",
    author: "Multiple authors",
    genre: "Classics",
    language: "Multiple",
    rating: 4.6,
    source: "Project Gutenberg",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80",
    description: "Discover public-domain books through a recognized external library.",
    url: "https://www.gutenberg.org/"
  }
];

const achievements = [
  ["📖", "First Chapter", "Complete your first chapter", true, "1 / 1"],
  ["📚", "Bookworm", "Complete 5 novels", true, "5 / 5"],
  ["🔥", "Dedicated Reader", "Reach a 7-day reading streak", true, "7 / 7"],
  ["🌍", "World Reader", "Read in 3 languages", false, "2 / 3"],
  ["⭐", "Reviewer", "Write 10 chapter reviews", false, "7 / 10"],
  ["🏆", "Top 10 Reader", "Reach the weekly top 10", false, "Rank #14"],
  ["🧭", "Genre Explorer", "Read 10 different genres", false, "6 / 10"],
  ["💬", "Community Voice", "Write 25 meaningful comments", false, "18 / 25"]
];

function App() {
  const [page, setPage] = useState("home");
  const [selectedBook, setSelectedBook] = useState(books[0]);
  const [dark, setDark] = useState(true);
  const [query, setQuery] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    { user: "LilyReads", text: "That ending completely changed my theory!", tag: "Theory", likes: 24 },
    { user: "BookExplorer", text: "The pacing in this chapter was excellent.", tag: "Reaction", likes: 11 }
  ]);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return books;
    return books.filter(b =>
      [b.title, b.author, b.genre, b.language].join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  const openBook = (book) => {
    setSelectedBook(book);
    setPage("details");
    window.scrollTo(0, 0);
  };

  const addComment = () => {
    if (!comment.trim() || !rating) return;
    setComments([{ user: "Alex Morgan", text: comment.trim(), tag: "Review", likes: 0 }, ...comments]);
    setComment("");
    setRating(0);
  };

  return (
    <div className={dark ? "app dark" : "app light"}>
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")}>
          <span className="brand-mark">⌁</span>
          <span>Global <b>Novel</b></span>
        </button>
        <div className="top-actions">
          <button className="icon-btn" onClick={() => setPage("search")}>⌕</button>
          <button className="icon-btn" onClick={() => setPage("notifications")}>♧</button>
          <button className="theme-btn" onClick={() => setDark(!dark)}>{dark ? "☀" : "☾"}</button>
        </div>
      </header>

      <main className="shell">
        {page === "home" && <Home onOpen={openBook} setPage={setPage} />}
        {page === "discover" && <Discover onOpen={openBook} setPage={setPage} />}
        {page === "search" && (
          <Search query={query} setQuery={setQuery} results={results} onOpen={openBook} setPage={setPage} />
        )}
        {page === "world" && <WorldLibrary />}
        {page === "details" && (
          <NovelDetails
            book={selectedBook}
            onRead={() => setPage("reader")}
            onBack={() => setPage("home")}
            setPage={setPage}
          />
        )}
        {page === "reader" && (
          <Reader
            book={selectedBook}
            onBack={() => setPage("details")}
            setPage={setPage}
          />
        )}
        {page === "review" && (
          <ChapterReview
            book={selectedBook}
            rating={rating}
            setRating={setRating}
            comment={comment}
            setComment={setComment}
            comments={comments}
            addComment={addComment}
            setPage={setPage}
          />
        )}
        {page === "library" && <Library books={books} onOpen={openBook} />}
        {page === "community" && <Community />}
        {page === "profile" && <Profile setPage={setPage} />}
        {page === "achievements" && <Achievements setPage={setPage} />}
        {page === "subscription" && <Subscription />}
        {page === "notifications" && <Notifications />}
        {page === "settings" && <Settings />}
      </main>

      <nav className="bottom-nav">
        {[
          ["home", "⌂", "Home"],
          ["discover", "✦", "Discover"],
          ["library", "▣", "Library"],
          ["community", "◉", "Community"],
          ["profile", "◯", "Profile"]
        ].map(([id, icon, label]) => (
          <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>
            <span>{icon}</span><small>{label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}

function Home({ onOpen, setPage }) {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">THURSDAY, AUGUST 20</p>
          <h1>Good morning, Alex <span>👋</span></h1>
          <p className="muted">Ready for another chapter?</p>
        </div>
        <button className="avatar" onClick={() => setPage("profile")}>AM</button>
      </section>

      <SectionTitle title="Continue Reading" action="View all" />
      <div className="continue-card">
        <img src={books[0].cover} />
        <div className="continue-copy">
          <span className="pill">Fantasy · Chapter 18</span>
          <h2>{books[0].title}</h2>
          <p>By {books[0].author}</p>
          <div className="progress"><span style={{width: "65%"}} /></div>
          <div className="progress-row"><span>65% complete</span><span>10h 30m left</span></div>
          <button className="primary" onClick={() => setPage("reader")}>Continue Reading →</button>
        </div>
      </div>

      <SectionTitle title="Recommended For You" action="View all" />
      <div className="book-grid">
        {books.slice(0, 3).map(b => <BookCard key={b.id} book={b} onOpen={onOpen} />)}
      </div>

      <SectionTitle title="Weekly Leaderboard" action="See all" />
      <div className="leaderboard">
        {["The Shadow Prince", "The Midnight Library", "A Court of Mist and Fury"].map((x, i) => (
          <div className="leader-row" key={x}>
            <strong>0{i+1}</strong><span>{x}</span><em>{[8.9, 8.4, 8.1][i]}h</em>
          </div>
        ))}
      </div>

      <div className="feature-strip">
        <div onClick={() => setPage("world")}><span>🌐</span><b>World Library</b><small>Discover books outside the app</small></div>
        <div onClick={() => setPage("achievements")}><span>🏆</span><b>Achievements</b><small>Track your reading milestones</small></div>
      </div>
    </>
  );
}

function Discover({ onOpen, setPage }) {
  return (
    <>
      <PageHeader title="Discover" subtitle="Find your next world to disappear into." />
      <div className="tabs"><b>For You</b><span>Trending</span><span>New Releases</span><span>Top Rated</span></div>
      <SectionTitle title="Trending Now" action="See all" />
      <div className="book-grid">
        {books.map(b => <BookCard key={b.id} book={b} onOpen={onOpen} />)}
      </div>
      <div className="collection-card">
        <div><span className="eyebrow">CURATED COLLECTION</span><h2>Fantasy worlds you can disappear into</h2><button className="secondary" onClick={() => setPage("world")}>Explore World Library</button></div>
      </div>
    </>
  );
}

function Search({ query, setQuery, results, onOpen, setPage }) {
  return (
    <>
      <PageHeader title="Search" subtitle="Titles, authors, genres, languages and characters." />
      <div className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search novels, authors..." /></div>
      <div className="filter-row"><button>Genre ▾</button><button>Language ▾</button><button>Rating ▾</button><button>Length ▾</button></div>
      <SectionTitle title={`${results.length} results`} action="Filters" />
      <div className="result-list">
        {results.map(b => <BookRow key={b.id} book={b} onOpen={onOpen} />)}
      </div>
      <button className="external-banner" onClick={() => setPage("world")}>
        <span>🌐</span><div><b>Search by external libraries</b><small>Discover novels available from authorized external sources.</small></div><strong>→</strong>
      </button>
    </>
  );
}

function WorldLibrary() {
  return (
    <>
      <PageHeader title="World Library" subtitle="Discover novels from authorized external sources." />
      <div className="info-banner"><span>🌐</span><div><b>External Source</b><small>These novels are not hosted by Global Novel. You will be taken to the source website to read them.</small></div></div>
      <div className="result-list">
        {externalBooks.map(b => (
          <div className="external-result" key={b.id}>
            <img src={b.cover} />
            <div className="result-copy">
              <span className="external-label">EXTERNAL SOURCE</span>
              <h3>{b.title}</h3><p>By {b.author}</p>
              <div className="meta">★ {b.rating} · {b.genre} · {b.language}</div>
              <small>{b.description}</small>
              <a className="primary link-btn" href={b.url} target="_blank" rel="noreferrer">Read on Source ↗</a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function NovelDetails({ book, onRead, onBack, setPage }) {
  return (
    <>
      <button className="back" onClick={onBack}>← Back</button>
      <section className="detail-hero">
        <img src={book.cover} className="detail-cover" />
        <div className="detail-copy">
          <span className="pill">{book.genre} · {book.language}</span>
          <h1>{book.title}</h1>
          <p>By <b>{book.author}</b></p>
          <div className="rating">★ {book.rating} <span>(12.4K ratings)</span></div>
          <p className="description">{book.description}</p>
          <div className="stat-grid"><span><b>512</b><small>Pages</small></span><span><b>27</b><small>Chapters</small></span><span><b>10h 30m</b><small>Est. read</small></span></div>
          <div className="actions"><button className="primary" onClick={onRead}>Start Reading →</button><button className="secondary" onClick={() => setPage("library")}>＋ Add to Library</button></div>
        </div>
      </section>
      <div className="detail-section"><h2>About this novel</h2><p>{book.description} Themes include magic, adventure and royalty.</p></div>
      <div className="detail-section"><h2>Community Rating</h2><div className="rating-bars">{[5,4,3,2,1].map(n => <div key={n}><span>{n} ★</span><div><i style={{width: `${[82,12,4,1,1][5-n]}%`}} /></div></div>)}</div></div>
    </>
  );
}

function Reader({ book, onBack, setPage }) {
  return (
    <div className="reader">
      <div className="reader-top"><button onClick={onBack}>←</button><span>{book.title}</span><button>⚙</button></div>
      <div className="reader-meta">Chapter 18 of 27 · 66%</div>
      <article>
        <p className="chapter-kicker">CHAPTER 18</p>
        <h1>The Turning Point</h1>
        <p>The wind howled across the barren plains, carrying with it the scent of burning embers and fallen soldiers.</p>
        <p>Auren stood at the edge of the cliff, his cloak whipping in the storm, looking out at the kingdom he had once called home.</p>
        <p>Everything had changed.</p>
        <p>Yet, one thing remained the same—his promise.</p>
      </article>
      <div className="reader-controls"><span>☼</span><input type="range" defaultValue="55" /><span>A+</span></div>
      <div className="chapter-progress"><span style={{width: "66%"}} /></div>
      <button className="chapter-finish" onClick={() => setPage("review")}>Finish Chapter →</button>
    </div>
  );
}

function ChapterReview({ book, rating, setRating, comment, setComment, comments, addComment, setPage }) {
  return (
    <>
      <button className="back" onClick={() => setPage("reader")}>← Back to Chapter</button>
      <section className="review-header"><span className="success">✓ Chapter completed</span><h1>How was this chapter?</h1><p>{book.title} · Chapter 18</p></section>
      <div className="star-picker">{[1,2,3,4,5].map(n => <button key={n} className={rating >= n ? "selected" : ""} onClick={() => setRating(n)}>★</button>)}</div>
      <div className="review-box"><textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Write your chapter review or reaction..." /><div className="review-actions"><select defaultValue="Review"><option>Review</option><option>Reaction</option><option>Theory</option><option>Question</option><option>Spoiler</option></select><button className="primary" onClick={addComment}>Post Review</button></div></div>
      <SectionTitle title="Chapter Discussion" action="Sort" />
      <div className="comments">
        {comments.map((c, i) => <div className="comment" key={i}><div className="comment-avatar">{c.user.slice(0,2)}</div><div><b>{c.user}</b><span className="tag">{c.tag}</span><p>{c.text}</p><small>♡ {c.likes} · Reply · Report</small></div></div>)}
      </div>
      <div className="spoiler-card"><b>🛡 Spoiler protection</b><p>Comments tagged as spoilers are hidden behind “Contains Spoiler — Tap to Reveal”.</p></div>
      <button className="primary wide" onClick={() => setPage("reader")}>Next Chapter →</button>
    </>
  );
}

function Library({ books, onOpen }) {
  return <><PageHeader title="My Library" subtitle="Your stories, organized your way." /><div className="tabs"><b>Currently Reading</b><span>Finished</span><span>Wishlist</span></div><div className="result-list">{books.map(b => <BookRow key={b.id} book={b} onOpen={onOpen} />)}</div></>;
}

function Community() {
  return <><PageHeader title="Community" subtitle="Discuss stories with readers and authors." /><div className="tabs"><b>Feed</b><span>Discussions</span><span>Reviews</span><span>Authors</span></div>{["Just finished this masterpiece! What did everyone think?", "Here are my top 5 fantasy recommendations.", "Theory: the shadow prince knew the truth all along."].map((x,i)=><div className="post" key={i}><div className="post-head"><span className="avatar">{["LR","BE","AM"][i]}</span><div><b>{["LilyReads","BookExplorer","Alex Morgan"][i]}</b><small>{i+2}h ago</small></div></div><p>{x}</p><div className="post-actions">♡ {124-i*31} &nbsp; · &nbsp; 💬 {32-i*8} &nbsp; · &nbsp; Share</div></div>)}</>;
}

function Profile({ setPage }) {
  return <><PageHeader title="Profile" subtitle="@alexreads" /><div className="profile-card"><div className="profile-main"><div className="profile-avatar">AM</div><div><h2>Alex Morgan</h2><p>Stories, worlds and one more chapter.</p></div><button className="secondary">Edit</button></div><div className="profile-stats"><span><b>28</b><small>Books</small></span><span><b>12</b><small>Reviews</small></span><span><b>305</b><small>Followers</small></span><span><b>168</b><small>Following</small></span></div></div><div className="achievement-preview"><SectionTitle title="Achievements" action="View all" onAction={() => setPage("achievements")} /><div className="badge-row">{achievements.slice(0,5).map((a,i)=><div className={a[3] ? "badge" : "badge locked"} key={i}><span>{a[0]}</span><small>{a[1]}</small></div>)}</div></div><div className="menu-list"><button onClick={() => setPage("achievements")}>🏆 Achievements <span>›</span></button><button>📊 Reading Statistics <span>›</span></button><button>⭐ My Reviews <span>›</span></button><button>👥 Following <span>›</span></button><button onClick={() => setPage("subscription")}>💎 Subscription <span>›</span></button><button onClick={() => setPage("settings")}>⚙ Settings <span>›</span></button></div></>;
}

function Achievements({ setPage }) {
  return <><button className="back" onClick={() => setPage("profile")}>← Profile</button><PageHeader title="Achievements" subtitle="Milestones earned through reading and community activity." /><div className="achievement-summary"><b>3</b><span>of 8 shown achievements unlocked</span></div><div className="achievement-list">{achievements.map((a,i)=><div className={a[3] ? "achievement" : "achievement locked"} key={i}><span className="achievement-icon">{a[0]}</span><div><h3>{a[1]}</h3><p>{a[2]}</p><div className="mini-progress"><i style={{width: a[3] ? "100%" : `${parseInt(a[4]) / 3}%`}} /></div><small>{a[4]}</small></div>{a[3] && <b className="unlocked">Unlocked</b>}</div>)}</div></>;
}

function Subscription() {
  return <><PageHeader title="Premium" subtitle="Read more. Read better. Read without interruptions." /><div className="premium-card"><span>✦ GLOBAL NOVEL PREMIUM</span><h1>Your library without limits.</h1><p>Ad-free reading, eligible premium novels, advanced statistics, offline reading where permitted and premium translations where available.</p><button className="primary">Choose Premium · ₹299/month</button></div><div className="plan-list"><div><b>Free</b><span>Limited free reading</span><span>Rewarded-ad reading</span><span>Basic recommendations</span></div><div className="selected-plan"><b>Premium</b><span>Full eligible access</span><span>Ad-free reading</span><span>Advanced statistics</span><span>Offline where permitted</span></div></div></>;
}

function Notifications() {
  return <><PageHeader title="Notifications" subtitle="Stay up to date without missing your story." />{["New chapter available — The Shadow Prince", "You reached a 7-day reading streak 🔥", "LilyReads replied to your chapter review", "A new recommendation matches your taste"].map((n,i)=><div className="notification" key={i}><span>{["📖","🔥","💬","✨"][i]}</span><div><b>{n}</b><small>{i+1}h ago</small></div></div>)}</>;
}

function Settings() {
  return <><PageHeader title="Settings" subtitle="Account, reading, notifications, privacy and security." /><div className="settings-group"><h3>Account</h3>{["Name","Username","Email","Password","Account Security"].map(x=><button key={x}>{x}<span>›</span></button>)}</div><div className="settings-group"><h3>Reading</h3>{["Font & Size","Theme","Page Layout","Reading Language","Translation Preference","Auto-scroll"].map(x=><button key={x}>{x}<span>›</span></button>)}</div><div className="settings-group"><h3>Security</h3>{["Two-factor Authentication","Login Sessions","New-device Alerts","Account Recovery"].map(x=><button key={x}>{x}<span>›</span></button>)}</div></>;
}

function BookCard({ book, onOpen }) {
  return <button className="book-card" onClick={() => onOpen(book)}><img src={book.cover} /><div className="book-info"><b>{book.title}</b><small>{book.author}</small><span>★ {book.rating} · {book.genre}</span></div></button>;
}

function BookRow({ book, onOpen }) {
  return <button className="book-row" onClick={() => onOpen(book)}><img src={book.cover} /><div><span className="pill">{book.genre}</span><h3>{book.title}</h3><p>{book.author} · {book.language}</p><span className="meta">★ {book.rating} · {book.chapters} chapters</span><div className="progress"><span style={{width: `${book.progress}%`}} /></div></div><strong>›</strong></button>;
}

function SectionTitle({ title, action, onAction }) {
  return <div className="section-title"><h2>{title}</h2><button onClick={onAction}>{action}</button></div>;
}

function PageHeader({ title, subtitle }) {
  return <header className="page-header"><p className="eyebrow">GLOBAL NOVEL</p><h1>{title}</h1><p className="muted">{subtitle}</p></header>;
}

export default App;