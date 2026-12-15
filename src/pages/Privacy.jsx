import PageHero from '../components/PageHero'
import { school } from '../data/sources'

/** Privacy - plain-language notice. Linked from the footer and from Google's sign-in consent screen. */
export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy" subtext="What this website and the Firebird Hub app collect, and what they don't." />
      <section className="container-site section-space">
        <div className="mx-auto max-w-xl space-y-5 leading-relaxed text-body">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Browsing the site</h2>
          <p>
            You can read everything on fremontasb.org and use the Firebird Hub app without an account. We don&rsquo;t
            sell data or run ads. Your browser, or the app on your phone, may save small settings on your own device,
            like the language you picked, the first name you typed into the app, or a copy of the latest news so pages
            load faster. These stay on your device, and deleting the app removes them.
          </p>
          <p>
            We use Google Analytics to count visits and see which pages and links people use. It sets a cookie that
            tells one visit from another, but it never receives your name, your email, or anything you type into a form.
            Google&rsquo;s advertising and ad personalization features are turned off. The Firebird Hub app for iPhone
            doesn&rsquo;t use Google Analytics or any other analytics or tracking.
          </p>

          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Sign in with Google (nominations and voting)</h2>
          <p>
            Some ASB forms, like Homecoming Court nominations, ask you to sign in with your school Google account so each
            student gets exactly one say. When you sign in, Google tells us only your name and school email address. We
            never see your password and get no access to your Google Drive, Gmail, or anything else in your account.
          </p>
          <p>
            We store your school email next to what you submitted (for example, your nominees) in a private ASB Google
            Sheet. Only ASB officers (the student leaders in ASB) and ASB advisors can open it. We use it only to count
            one entry per student and to tally the results, and your name and email are never shown publicly.
          </p>
          <p>
            The Firebird Hub app for iPhone doesn&rsquo;t use Google sign-in. If you type your first name into the app, it
            stays on your phone and is never sent to us.
          </p>

          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">The contact form</h2>
          <p>
            You don&rsquo;t need to sign in to send us a message. When you use the form on the Contact page, or Tell ASB anything in
            the Firebird Hub app, we save your name, the email you give us, and your message in a private ASB Google Sheet. Only ASB officers and ASB
            advisors can open it. We use it only to read your message and reply to you, and we never share it or show it
            publicly.
          </p>

          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Ask Felipe in the Firebird Hub app</h2>
          <p>
            Ask Felipe answers questions in the Firebird Hub app. Simple questions, like what period it is or when the next game is, are answered on your own device from the app&rsquo;s data and are not sent anywhere.
          </p>
          <p>
            Other questions are sent to Google&rsquo;s Gemini AI service so it can write an answer. We send your question, your last few messages in that chat, and the language you picked. If you have connected Schoology and your question is about your assignments, we also send the title, type, due date and short description of the matching assignments, up to 12 of them. We never send your name, your email, or your Schoology calendar link.
          </p>
          <p>
            In the Firebird Hub app for iPhone, Ask Felipe doesn&rsquo;t use AI, and nothing is sent to Gemini or any other
            AI service. Questions it can&rsquo;t answer on your phone go to the app&rsquo;s server, which answers them from
            the same school information: events, games, clubs, announcements, spirit points and the bell schedule. We send
            your question, your last few messages in that chat, the language you picked and, for a question about your
            assignments, the matching assignments. The server uses them only to answer, and doesn&rsquo;t keep or count them.
          </p>
          <p>
            Answers to general questions, like when the fall play is or when a club meets, are kept on the app&rsquo;s server for up to 6 hours, so other students who ask the same thing get the answer faster. They are kept without your earlier messages, without your assignments and without anything that says who asked. Answers to questions about your assignments, or to follow-ups on earlier messages, are never kept.
          </p>
          <p>
            To keep Felipe working for everyone, the server also counts how many questions each browser and each network asks in a day. It keeps those counts under a scrambled code instead of your network address, and they are deleted after about a day.
          </p>
          <p>
            We don&rsquo;t save your questions or your assignments, and no one at ASB reads them. When a question goes to Gemini, Google handles it under its Gemini API terms and may use it to improve its services. Please don&rsquo;t type private information, like passwords, grades or other students&rsquo; details, into Ask Felipe.
          </p>

          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Your Schoology grades and assignments in the Firebird Hub app</h2>
          <p>
            If you choose to, you can sign in with Schoology in the app (on the website version). Schoology asks you to
            approve Firebird Hub, and you can say no. Once you approve, the app&rsquo;s server reads your classes,
            assignments and grades from Schoology each time you open the app, only to show them to you. Your Schoology
            sign-in is locked with a key only our server has and kept on your device; the server doesn&rsquo;t save your
            grades, assignments or sign-in, and doesn&rsquo;t log them. What-if grades and the final exam calculator run
            on your device and aren&rsquo;t saved. Signing out removes it all from your device, and you can also remove
            Firebird Hub&rsquo;s access in Schoology&rsquo;s settings. Grades are never sent to Ask Felipe.
          </p>
          <p>
            Instead of signing in, you can paste your personal Schoology calendar link into the app to see your upcoming
            assignments (no grades). The app sends that link to its own server only to fetch your calendar, and the server
            doesn&rsquo;t save or log it. The link and your assignment list are kept only on your device, and you can remove
            them any time with Disconnect.
          </p>

          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Weather, reminders and slides in the app</h2>
          <p>
            The weather line asks Open-Meteo for the weather at the school&rsquo;s location, not yours, and the app never
            asks for your location. Reminders and the morning schedule note are set on your phone, and we don&rsquo;t run a
            server that sends notifications. The club info slides are shown from Google Slides, so Google can see that the
            slides were opened.
          </p>

          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Questions</h2>
          <p>
            Email us at <a href={`mailto:${school.email}`} className="link-brand [overflow-wrap:anywhere]">{school.email}</a> and
            we&rsquo;ll answer, or remove something you submitted, like a message you sent us. Everything else the app keeps is
            on your device, and deleting the app removes it.
          </p>
        </div>
      </section>
    </>
  )
}
