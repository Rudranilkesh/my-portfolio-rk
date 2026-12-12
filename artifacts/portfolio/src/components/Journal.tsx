export default function Journal() {
  return (
    <section id="journal">
      <h2>Notes from building</h2>
      <details>
        <summary>Why I built a URL shortener</summary>
        <p>Sometimes the link I paste into a chat is longer than the message I wrote. I wanted a shorter link to share, and I was curious about the other end of that click. How does a handful of characters get someone to the right page? I built a small Node.js service that looks up the original address and redirects the browser.</p>
      </details>
      <details>
        <summary>Why I built SocialSync AI</summary>
        <p>A project update for LinkedIn might need a much shorter caption for X. Once I’ve picked an image and written both versions, I still have to remember what’s scheduled and what’s already live. I built SocialSync AI so I could draft captions with AI, choose the accounts, and follow each post through to publication in one place.</p>
      </details>
      <details>
        <summary>Why I built Taskflow with plain JavaScript</summary>
        <p>I wanted to see every step between moving a task and updating the board. Keeping the task list, column totals, and visible cards in sync gave me a better understanding of the work React usually handles for me.</p>
      </details>
    </section>
  );
}
