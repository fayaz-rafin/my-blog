'use client'

import { useMemo } from 'react'

import { useLanguage, type Language } from '@/components/language-provider'

const formatDateForLanguage = (language: Language, date: Date) =>
  new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)

interface NowContentProps {
  lastUpdatedIso: string
}

export default function NowContent({ lastUpdatedIso }: NowContentProps): React.ReactElement {
  const { language } = useLanguage()
  const isFrench = language === 'fr'
  const lastUpdatedDate = useMemo(() => new Date(lastUpdatedIso), [lastUpdatedIso])
  const formattedDate = formatDateForLanguage(language, lastUpdatedDate)

  return (
    <main className="pb-16">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 border-b border-[color:var(--hairline)] pb-8 sm:mb-14 sm:pb-10">
          <p className="page-index">{isFrench ? '05 / Maintenant' : '05 / Now'}</p>
          <h1 className="page-title">{isFrench ? 'Maintenant' : 'Now'}</h1>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-raw)] sm:text-[11px] sm:tracking-[0.14em]">
            {isFrench ? 'Mis à jour' : 'Updated'}{' '}
            <time dateTime={lastUpdatedDate.toISOString()}>{formattedDate}</time>
          </p>
        </header>

        <div className="space-y-10 sm:space-y-14">
          <section className="space-y-4">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-raw)]">
              <span className="text-[var(--accent-raw)]">01</span> / {isFrench ? 'Priorités actuelles' : 'Current Focus'}
            </h2>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench
                ? 'Ma priorité actuelle est de travailler comme ingénieur IA / consultant chez KPMG Canada.'
                : 'My current focus is working as an AI Engineer / Consultant at KPMG Canada.'}
            </p>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench
                ? "Je me concentre aussi sur l'approfondissement du fonctionnement des LLM et de l'IA agentique, ainsi que de leur infrastructure et de la conception de leurs systèmes."
                : "I'm also focusing on learning more in depth about how LLMs and Agentic AI work, along with their infrastructure and systems design."}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-raw)]">
              <span className="text-[var(--accent-raw)]">02</span> / {isFrench ? 'Projets en cours' : 'Working On'}
            </h2>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench ? 'Je travaille actuellement sur plusieurs projets :' : 'Currently working on several projects:'}
            </p>
            <div className="space-y-2">
              <ul className="space-y-2 border-l border-[color:var(--hairline-strong)] pl-4">
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? 'Ce portfolio (eh oui !)' : 'Personal portfolio website (this one!)'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench
                    ? 'Une application iOS qui est un assistant agentique pour faire les courses.'
                    : 'An iOS app that is an agentic grocery shopping assistant.'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench
                    ? 'Une application iOS, juste pour moi, qui crée très rapidement un itinéraire de voyage adapté à mes besoins.'
                    : 'An iOS app, just for me, that builds a very quick travel itinerary tailored to my needs.'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench
                    ? 'Un jeu qui rend hommage au réseau de métro de la TTC de Toronto.'
                    : "A game that pays homage to Toronto's TTC subway system."}
                </li>
              </ul>
            </div>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench
                ? 'Et voici les projets open source auxquels je contribue :'
                : 'These are the open-source projects that I am contributing to:'}
            </p>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              <a
                href="https://github.com/SheerSt/pokewilds"
                className="text-[var(--accent-raw)] underline-offset-2 hover:underline"
                target="_blank"
                rel="noreferrer"
              >Pokewilds</a>
              {isFrench
                ? ' — un fan game/engine Pokémon Gen 2 construit sur libGDX'
                : ' — A Gen 2 Pokémon fan game/engine using libGDX'}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-raw)]">
              <span className="text-[var(--accent-raw)]">03</span> / Streaming
            </h2>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench
                ? 'Je fais une pause dans le streaming en ce moment, mais je vais bientôt reprendre !'
                : "I'm on a break from streaming right now, but I'll resume soon!"}
            </p>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench
                ? 'Je stream habituellement sur Twitch pour le plaisir, en jouant à des jeux comme Jump King, Celeste, Plants VS Zombies et Pokemon.'
                : 'I usually stream on Twitch for fun, playing games like Jump King, Celeste, Plants VS Zombies, and Pokemon.'}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-raw)]">
              <span className="text-[var(--accent-raw)]">04</span> / {isFrench ? 'Apprentissages' : 'Learning'}
            </h2>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench ? 'Je continue de me former sur :' : 'Always expanding my knowledge in:'}
            </p>
            <div className="space-y-2">
              <ul className="space-y-2 border-l border-[color:var(--hairline-strong)] pl-4">
                <li className="text-[var(--muted-raw)]">{isFrench ? 'Patrons avancés React' : 'Advanced React patterns'}</li>
                <li className="text-[var(--muted-raw)]">{isFrench ? 'Architecture logicielle' : 'Software architecture'}</li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? 'Infrastructures cloud (AWS, Azure)' : 'Cloud infrastructure (AWS, Azure)'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? 'Programmation orientée objet en Java' : 'Java Object Oriented Programming'}
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-raw)]">
              <span className="text-[var(--accent-raw)]">05</span> / {isFrench ? 'Localisation' : 'Location'}
            </h2>
            <p className="leading-relaxed text-[var(--muted-raw)]">
              {isFrench
                ? "Je vis actuellement à Toronto (Ontario, Canada). J'aime beaucoup la scène tech locale et sa communauté de développeurs."
                : "I'm currently based in Toronto, Ontario, Canada. I love the tech scene here and the vibrant community of developers."}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-raw)]">
              <span className="text-[var(--accent-raw)]">06</span> / {isFrench ? 'Objectifs pour 2026' : 'Goals for 2026'}
            </h2>
            <div className="space-y-2">
              <ul className="space-y-2 border-l border-[color:var(--hairline-strong)] pl-4">
                <li className="text-[var(--muted-raw)]">{isFrench ? 'Lancer 3 projets personnels' : 'Launch 3 side projects'}</li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? 'Écrire un billet technique par mois' : 'Write one technical blog post per month'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? 'Contribuer à davantage de projets open source' : 'Contribute to more open source projects'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? 'Améliorer mes compétences en architecture système' : 'Improve system design skills'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? 'Mieux comprendre la bourse' : 'Learn more about the stock market'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? "Apprendre le développement d'applications Swift" : 'Learn app development in Swift'}
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-raw)]">
              <span className="text-[var(--accent-raw)]">07</span> / {isFrench ? 'Lectures du moment' : 'Currently Reading'}
            </h2>
            <div className="space-y-2">
              <ul className="space-y-2 border-l border-[color:var(--hairline-strong)] pl-4">
                <li className="text-[var(--muted-raw)]">{isFrench ? '« Dune » de Frank Herbert' : '"Dune" by Frank Herbert'}</li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? '« Lovecraft Compendium » de H.P. Lovecraft' : '"Lovecraft Compendium" by H.P. Lovecraft'}
                </li>
                <li className="text-[var(--muted-raw)]">
                  {isFrench ? '« We’ll Prescribe You a Cat » de Syou Ishida' : '"We\'ll Prescribe You a Cat" by Syou Ishida'}
                </li>
              </ul>
            </div>
          </section>

          <footer className="border-t border-[color:var(--hairline)] pt-8">
            <p className="text-sm leading-relaxed text-[var(--muted-raw)]">
              {isFrench ? 'Ceci est une « now page » inspirée de ' : 'This is a "now page", inspired by '}
              <a
                href="https://nownownow.com/about"
                className="text-[var(--accent-raw)] underline-offset-2 hover:underline"
                target="_blank"
                rel="noreferrer"
              >nownownow.com</a>
              {isFrench
                ? '. Elle présente ce sur quoi je me concentre en ce moment.'
                : ". It shows what I'm currently focused on at this point in my life."}
            </p>
          </footer>
        </div>
      </div>
    </main>
  )
}
