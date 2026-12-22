// @ts-ignore
import vivekImg from '/vivek.png'
// @ts-ignore
import neeleshImg from '/neelesh_new.jpg'
// @ts-ignore
import sofiaImg from '/sofia.png'
// Kyler temporarily removed from the Team page; uncomment to restore.
// // @ts-ignore
// import kylerImg from '/kyler_new.jpg'
// @ts-ignore
import colinImg from '/colin_new.jpg'
// @ts-ignore
import rosenthalImg from '/rosenthal.png'
// @ts-ignore
import krystalImg from '/krystal.png'
// @ts-ignore
import paltielImg from '/paltiel.png'
// @ts-ignore
import gliedImg from '/glied.png'
// @ts-ignore
import seanImg from '/sean.jpg'
// @ts-ignore
import emmaImg from '/emma_new.jpg'
// @ts-ignore
import srishtiImg from '/srishti_new.jpg'
// @ts-ignore
import hollyImg from '/holly.jpg'
// @ts-ignore
import leoImg from '/leo_new.jpg'
// @ts-ignore
import usmanImg from '/usman_new.jpg'

export interface TeamMember {
  name: string
  role: string
  affiliation?: string
  image?: string
}

export const leadership: TeamMember[] = [
  { name: 'Vivek Malik', role: 'Co-President', image: vivekImg },
  { name: 'Neelesh Pandey', role: 'Co-President', image: neeleshImg },
  // { name: 'Kyler Parker', role: 'Vice President of Operations', image: kylerImg },
  { name: 'Sofia Grimm', role: 'Vice President of Consulting', image: sofiaImg },
  { name: 'Colin George', role: 'Vice President of External Affairs', image: colinImg },
]

export const board: TeamMember[] = [
  { name: 'Sean Yu', role: 'Director of Research', image: seanImg },
  { name: 'Srishti Swaminathan', role: 'Director of Communications', image: srishtiImg },
  { name: 'Emma Lee', role: 'Co-Director of Membership', image: emmaImg },
  { name: 'Holly Tran', role: 'Co-Director of Membership', image: hollyImg },
  { name: 'Leonardo Chung', role: 'Director of Outreach', image: leoImg },
  { name: 'Usman Khalid', role: 'Director of Finance', image: usmanImg },
]

export const advisors: TeamMember[] = [
  { name: 'David Rosenthal, MD', role: 'Associate Professor of Medicine', affiliation: 'Yale School of Medicine', image: rosenthalImg },
  { name: 'John Krystal, MD', role: 'Professor of Psychiatry', affiliation: 'Yale School of Medicine', image: krystalImg },
  { name: 'A. David Paltiel, PhD, MBA', role: 'Professor of Public Health', affiliation: 'Yale School of Public Health', image: paltielImg },
  { name: 'Sherry Glied, PhD', role: 'Professor of Public Service', affiliation: 'New York University', image: gliedImg },
]
