import React, { useState } from 'react'

// Vyoma Books - Single-file React component
// Tailwind CSS classes used (ensure Tailwind is configured in your project)
// Drop this component into a React app (CRA/Vite/Next) and render <VyomaBooksApp />

export default function VyomaBooksApp() {
  const [query, setQuery] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const featured = {
    title: 'Leadeger of lies',
    subtitle: 'A story by Prasoon Jadon',
    blurb:
      `In the city of toppers, one man aced the art of deception.

When Chartered Accountant Prashant Rathore arrives in Kota, he thinks he's landed the job of a lifetime-financial controller for the biggest coaching empire in India. But behind the glowing billboards and booming results lies a dark secret: fake students, forged records, and a fraud worth crores.

As Prashant uncovers the empire's lies, a twisted temptation grows. Caught in the glamour of money, power, and manipulation, he doesn't just cover up the scam-he builds his own.

One entry at a time, he rewrites the books. One lie at a time, he engineers India's most daring 1000 crore accounting fraud.

But in a world built on numbers, how long can a lie survive?`

,
    cover: 'https://img.wattpad.com/cover/398718330-256-k420745.jpg',
  }

  const books = [
    { id: 1, title: 'ledger of lies', author: 'Prasoon Jadon', excerpt: 'Chapter 1: The god of education', link: 'https://www.wattpad.com/1563302029-ledger-of-lies-chapter-1-the-god-of-education' },
    { id: 2, title: 'Smile and butterflies', author: 'Prasoon Jadon ', excerpt: 'Slice-of-life and little nostalgia ', link: 'https://www.wattpad.com/story/401588601-smiles-and-butterflies' },
    { id: 3, title: 'Poetry page  ', author: 'Prasoon Jadon', excerpt: 'Hindi poems , song , and quotes ', link: 'https://www.instagram.com/dil_ke_panne_shayari/' },
  ]

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    // Simple mailto fallback for quick MVP — replace with server endpoint later
    const name = e.target.name.value
    const email = e.target.email.value
    const title = e.target.title.value
    const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0ATitle: ${title}%0AContent: (attached or paste link)`)
    const mailto = `mailto:vyomanews@gmail.com?subject=Vyoma Books Submission: ${encodeURIComponent(title)}&body=${body}`
    // Open mail client
    window.location.href = mailto
    setSubmitting(false)
    setSent(true)
  }

  const filtered = books.filter(b => b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-bold">V</div>
            <div>
              <h1 className="text-lg font-semibold">Vyoma Books</h1>
              <p className="text-xs text-slate-500">Stories & research by youth — published by Vyoma</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#books" className="hover:underline">Books</a>
            <a href="#research" className="hover:underline">Research</a>
            <a href="#submit" className="hover:underline">Submit</a>
            <a href="https://vyomaco.wordpress.com/2025/12/05/the-reality-behind-the-unfair-bihar-election-debate/" target="_blank" rel="noopener noreferrer" className="text-indigo-600">Issue #1</a>
          </nav>

          <div className="flex items-center md:hidden">
            <button
              type="button"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-md hover:bg-slate-100"
            >
              {menuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M3 5h14a1 1 0 100-2H3a1 1 0 100 2zm14 6H3a1 1 0 100 2h14a1 1 0 100-2zm0 6H3a1 1 0 100 2h14a1 1 0 100-2z" clipRule="evenodd" />
                </svg>
              )}
            </button>
            <a href="#submit" className="ml-2 px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">Submit</a>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="max-w-5xl mx-auto px-4 py-2 flex flex-col gap-2">
              <a href="#books" className="py-2 hover:underline">Books</a>
              <a href="#research" className="py-2 hover:underline">Research</a>
              <a href="#submit" className="py-2 hover:underline">Submit</a>
              <a href="https://vyomaco.wordpress.com/2025/12/05/the-reality-behind-the-unfair-bihar-election-debate/" target="_blank" rel="noopener noreferrer" className="py-2 text-indigo-600">Issue #1</a>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <section className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-extrabold">Vyoma Books</h2>
            <p className="mt-3 text-slate-600">Home for fiction, poetry, and youth research. Serialized novels, Wattpad originals and community anthologies — all curated by young editors.</p>

            <div className="mt-6 flex gap-3">
              <a href="#books" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Explore Books</a>
              <a href="#submit" className="px-4 py-2 border border-slate-200 rounded-md">Submit a story</a>
            </div>

            <div className="mt-6 bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold">Featured — {featured.title}</h3>
              <p className="text-sm text-slate-600 mt-2">{featured.subtitle}</p>
              <p className="mt-3 text-slate-700">{featured.blurb}</p>
            </div>
          </div>

          <div className="hidden md:block">
            <img src={featured.cover} alt="Featured cover" className="rounded-lg shadow max-w-full h-auto" />
          </div>
        </section>

        <section id="books" className="mt-12">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">Catalog</h3>
            <div className="flex items-center gap-2">
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search title or author" className="px-3 py-2 rounded-md border min-w-0" />
              <a href="/issues" className="text-sm text-indigo-600">All issues</a>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(book => (
              <article key={book.id} className="bg-white rounded-lg p-4 shadow-sm w-full">
                <h4 className="font-semibold">{book.title}</h4>
                <p className="text-xs text-slate-500">by {book.author}</p>
                <p className="mt-2 text-slate-700 text-sm">{book.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <a href={book.link} className="text-indigo-600 text-sm">Read</a>
                  <button type="button" className="text-sm text-slate-500">Share</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="mt-12">
          <h3 className="text-2xl font-bold">Vyoma Research (Preview)</h3>
          <p className="mt-3 text-slate-600">Soon: youth research briefs, policy notes, and data summaries. Perfect for students and researchers who want to publish short papers and thinkpieces.</p>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold">Research template: How to publish</h4>
              <p className="text-sm text-slate-600 mt-2">Short format: 800–1500 words, one infographic, clear references. We will provide an editor for accepted papers.</p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold">Call for student papers</h4>
              <p className="text-sm text-slate-600 mt-2">Submit mini‑research on social issues, tech policy, or local investigations. Top picks will be published and credited.</p>
            </div>
          </div>
        </section>

        <section id="submit" className="mt-12 bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-2xl font-bold">Submit to Vyoma Books</h3>
          <p className="mt-2 text-slate-600">We accept short fiction, serialized novels (Wattpad links ok), poetry, and youth research. Use the form below or email <a href="mailto:vyomaco.team@gmail.com" className="text-indigo-600">vyomaco.team@gmail.com</a>.</p>

          <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-3">
            <input name="name" required placeholder="Your name" className="px-3 py-2 border rounded-md w-full" />
            <input name="email" type="email" required placeholder="Email" className="px-3 py-2 border rounded-md w-full" />
            <input name="title" required placeholder="Story / Paper title" className="px-3 py-2 border rounded-md w-full" />
            <textarea name="summary" rows={4} placeholder="Short summary or paste link to Google Doc / Wattpad" className="px-3 py-2 border rounded-md w-full" />

            <div className="flex items-center gap-3">
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send submission'}
              </button>
              {sent && <span className="text-green-600">Opened mail client — complete your email to send.</span>}
            </div>

            <p className="text-xs text-slate-500">By submitting, you confirm this is your original work and you give Vyoma non-exclusive rights to publish it with proper attribution.</p>
          </form>
        </section>

        <footer className="mt-12 py-8 border-t">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">© Vyoma.co — Vyoma Books</p>
            <div className="text-sm text-slate-500">Follow: <a href="https://x.com/vyomanews" target="_blank" rel="noopener noreferrer" className="text-indigo-600">@vyomaco</a></div>
          </div>
        </footer>
      </main>
    </div>
  )
}
