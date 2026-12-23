import { site } from '../config/site'
import { PageMeta } from '../components/ui/PageMeta'

export function PrivacyPage() {
  return (
    <>
      <PageMeta title="Privacy" path="/privacy" description="How the CHIP Solutions website handles your information." />
      <section className="container-x pt-36 pb-24 sm:pt-44 md:pb-32">
        <p className="eyebrow text-muted">Privacy</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>Privacy policy.</span></span>
        </h1>
        <div className="reveal mt-12 grid max-w-2xl gap-10 text-lg leading-relaxed">
          <p className="text-muted">Last updated: 23 December 2026. In short: we only use what you send us to reply to you.</p>
          <div>
            <h2 className="display-lg text-3xl">The contact form</h2>
            <p className="mt-4 text-muted">
              When you send the form, your name, email, optional phone number, the service you chose and your message are
              sent to our team inbox ({site.email}) by our email provider, Resend. The website itself does not save
              your message anywhere. We keep the email only as long as we need it to talk with you.
            </p>
          </div>
          <div>
            <h2 className="display-lg text-3xl">Visit statistics</h2>
            <p className="mt-4 text-muted">
              We count page visits with Vercel Web Analytics to see which pages are useful. It uses no cookies, and the
              counts are not tied to you or your IP address: it records things like the page, the referring site, the
              country, the browser and the type of device, and forgets each visit’s session after 24 hours. It cannot
              follow you across other websites.
            </p>
          </div>
          <div>
            <h2 className="display-lg text-3xl">What we do not do</h2>
            <p className="mt-4 text-muted">
              We do not sell or share your details, add you to a mailing list, or use any cookies.
              If you pick light or dark mode, that choice is saved only in your own browser.
              The site loads its fonts from Google Fonts, which sees your IP address like any website you visit.
            </p>
          </div>
          <div>
            <h2 className="display-lg text-3xl">Your choices</h2>
            <p className="mt-4 text-muted">
              To see, correct or delete what you sent us, email{' '}
              <a className="font-semibold text-ink underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
