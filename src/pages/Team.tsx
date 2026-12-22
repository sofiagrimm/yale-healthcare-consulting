import { FadeIn, StaggerContainer, StaggerItem, BlurReveal } from '../components/animations/FadeIn'
import { Link } from 'react-router'
import { leadership, board, advisors, TeamMember } from '../data/team'
// @ts-ignore
import teamBannerImg from '/team-banner.jpg'

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('')
}

function MemberCard({ name, role, affiliation, image }: TeamMember) {
  return (
    <div className="group relative h-full overflow-hidden bg-white rounded-xl border border-gray-100 shadow-card px-4 pt-7 pb-6 sm:px-5 sm:pt-8 sm:pb-7 text-center transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1.5">
      {/* Yale-blue rule that draws in along the bottom edge on hover */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-yale-blue origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
      {image ? (
        <img
          src={image}
          alt={name}
          className="w-28 h-28 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-full object-cover mx-auto mb-5"
        />
      ) : (
        <div className="w-28 h-28 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-full bg-yale-blue/8 text-yale-blue font-bold text-2xl flex items-center justify-center mx-auto mb-5">
          {initials(name)}
        </div>
      )}
      <h3 className="font-semibold text-yale-blue text-[15px] sm:text-base leading-snug tracking-tight">{name}</h3>
      <p className="text-gray-500 text-[13px] sm:text-sm mt-1 leading-snug">{role}</p>
      {affiliation && <p className="text-gray-400 text-[12px] sm:text-[13px] mt-0.5 leading-snug">{affiliation}</p>}
    </div>
  )
}

/* By default a group is 4 across on desktop and 2 on mobile, centering any leftover cards.
   threeUp keeps the same card size but limits the row to 3 across on desktop, centered. */
function TeamSection({ eyebrow, title, members, tinted, threeUp }: { eyebrow: string; title: string; members: TeamMember[]; tinted?: boolean; threeUp?: boolean }) {
  return (
    <section className={`py-14 md:py-20 px-6 ${tinted ? 'bg-surface' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-8 md:mb-10">
          <p className="label-eyebrow mb-2">{eyebrow}</p>
          <h2 className="text-[2rem] font-bold text-yale-blue tracking-tight">{title}</h2>
        </FadeIn>
        {/* Desktop card width is (100% - 3 gaps) / 4. For threeUp the row is narrowed to exactly
            3 of those cards plus 2 gaps (75% - 0.3125rem), so the cards match the other sections. */}
        <StaggerContainer className={`flex flex-wrap justify-center gap-4 lg:gap-5 ${threeUp ? 'lg:max-w-[calc(75%-0.3125rem)] lg:mx-auto' : ''}`}>
          {members.map((member) => (
            <StaggerItem key={member.name} className={`w-[calc(50%-0.5rem)] ${threeUp ? 'lg:w-[calc(33.3333%-0.8333rem)]' : 'lg:w-[calc(25%-0.9375rem)]'}`}>
              <MemberCard {...member} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export default function Team() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative bg-yale-blue-deeper text-white h-[260px] sm:h-[340px] md:h-[420px] lg:h-[500px] overflow-hidden">
        <img
          src={teamBannerImg}
          alt="YHCC executive board members standing together on Yale's campus"
          className="absolute inset-0 w-full h-full object-cover object-[50%_38%]"
        />
        {/* Navy wash along the bottom so the title stays legible over the photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-yale-blue-deeper/85 via-yale-blue-deeper/20 via-50% to-transparent pointer-events-none" />
        <div className="absolute inset-0 flex items-end px-6">
          <div className="max-w-6xl mx-auto w-full pb-6 md:pb-10">
            <BlurReveal delay={0.1}>
              <h1 className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.1] drop-shadow-[0_2px_12px_rgba(7,32,80,0.6)]">Our Team</h1>
            </BlurReveal>
          </div>
        </div>
      </section>

      <TeamSection eyebrow="Leadership" title="Executive Board" members={leadership} />
      <TeamSection eyebrow="Board Members" title="Board" members={board} tinted threeUp />
      <TeamSection eyebrow="Advisors" title="Board of Advisors" members={advisors} />

      {/* Join Section */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <p className="label-eyebrow mb-3">Join Us</p>
            <h2 className="text-[2rem] font-bold text-yale-blue mb-4 tracking-tight">Join Our Team</h2>
            <p className="prose-body leading-relaxed mb-8">
              We&apos;re always looking for motivated Yale students interested in healthcare who want to work on something that matters.
              Applications open at the beginning of each semester.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/apply"
                className="bg-yale-blue text-white px-7 py-2.5 rounded-full font-semibold text-sm hover:bg-yale-blue-dark transition-all duration-300 hover:-translate-y-0.5"
              >
                Apply Now
              </Link>
              <a
                href="mailto:yhcc@dwighthall.org"
                className="border border-gray-200 text-gray-700 px-7 py-2.5 rounded-full font-semibold text-sm hover:border-yale-blue hover:text-yale-blue transition-all duration-200"
              >
                Get In Touch
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Diversity Statement */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="bg-yale-blue/4 border border-yale-blue/12 rounded-2xl p-10 text-center">
              <h3 className="text-xl font-bold text-yale-blue mb-3 tracking-tight">Diversity &amp; Inclusion</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                YHCC is committed to fostering a diverse and inclusive environment. We believe that varied
                perspectives and experiences strengthen our work and enable us to better serve the
                healthcare community. We welcome Yale College students from all backgrounds to apply and
                get involved.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
