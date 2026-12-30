import Image from "next/image"
import Link from "next/link"

interface Speaker {
  name: string
  role: string
  company: string
  week: string
  topic: string
  image: string
  linkedin?: string
}

export function Speakers() {

  const speakers: Speaker[] = [
    {
      name: "Dr. David An",
      role: "Partner",
      company: "Dracoon Ventures",
      week: "Week 1",
      topic: "Decentralization & Trust",

      image: "/speakers/David TUM Blockchain Conference.png",
      linkedin: "https://de.linkedin.com/in/davidan",
    },
    // Add more speakers here
    {
      name: "Jonas Gebele",
      role: "Research Associate",
      company: "Technical University of Munich",
      week: "Week 2",
      topic: "Cryptography and Hashing",
      image: "/speakers/csm_jonas-gebele_bfc36846d9.webp",
    },
    {
      name: "Laurent Castillo",
      role: "VP of Architecture",
      company: "Ledger",
      week: "Week 3",
      topic: "Wallets & Peer-to-Peer Networks & Propagation",
      image: "/speakers/Laurent.png",
    },
    {
      name: "Andi Schmitt",
      role: "Co-founder",
      company: "LightUpKryptos",
      week: "Week 4",
      topic: "Bitcoin Data Structure and Transactions",
      image: "/speakers/andi.jpeg",
    },
    {
      name: "Gopi Mehta",
      role: "Ex-President, Head of Education Research",
      company: "TUM Blockchain Club",
      week: "Week 5",
      topic: "Proof of Work, Mining, and Immutability",
      image: "/speakers/Gopi_yig.png",
    },
    {
      name: "Filip Rezabek",
      role: "Co-Founder SpaceComputer, Researcher",
      company: "SpaceComputer, FlashBots, TUM",
      week: "Week 6",
      topic: "Consensus Mechanisms: Beyond Proof-of-Work Lecture:",
      image: "/speakers/Filip.jpeg",
    },
    {
      name: "David Kurz",
      role: "Business Development",
      company: "Bitvavo",
      week: "Week 7",
      topic: "Ethereum: The World Computer (Architecture)",
      image: "/speakers/davidkurz.jpg",
    },
    {
      name: "Julian Hötzel",
      role: "Business Development",
      company: "Bitvavo",
      week: "Week 7",
      topic: "Ethereum: The World Computer (Architecture)",
      image: "/speakers/julian.hötzel.png",

    },
    {
      name: "Rafael Kaaz",
      role: "Head of Operations",
      company: "CashLink",
      week: "Week 8",
      topic: "Smart Contracts & Applications (The Software)",
      image: "/speakers/rafael.png",
    },
    {
      name: "Prof. Dr. Philipp Maume",
      role: "Professor of Law",
      company: "Technical University of Munich",
      week: "Week 9",
      topic: "The Financial Layer: Stablecoins, RWA & DeFi Intro",
      image: "/speakers/maume.jpg",
    },
    {
      name: "Dr. Christian Ziegler",
      role: "CTO",
      company: "Stealth Startup",
      week: "Week 10",
      topic: "Future Outlook: Beyond Finance (DePIN, Identity & DAO)",
      image: "/speakers/cz.jpg",
    },
    {
      name: "Felix Hoops",
      role: "PHD Candidate - Self Sovereign Identity",
      company: "Technical University of Munich",
      week: "Week 10",
      topic: "Future Outlook: Beyond Finance (DePIN, Identity & DAO)",
      image: "/speakers/felix.png",
    },
    {
      name: "Gaurav Sharma",
      role: "CEO/CTO",
      company: "IO.net",
      week: "Week 10",
      topic: "Future Outlook: Beyond Finance (DePIN, Identity & DAO)",
      image: "/speakers/gs.jpeg",
    }
  ]

  return (
      <section id="speakers" className="py-24 px-6 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-6">Industry Experts</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Meet Our Guest Speakers
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl">
            Learn directly from the builders and leaders shaping the Web3 ecosystem.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {speakers.map((speaker, index) => (
                <div
                    key={index}
                    className="group bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-all hover:-translate-y-1"
                >
                  {speaker.linkedin ? (
                      <Link href={speaker.linkedin} target="_blank" rel="noopener noreferrer">
                        <div className="mb-6 relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-accent/20 group-hover:border-accent transition-colors cursor-pointer">
                          <Image
                              src={speaker.image}
                              alt={speaker.name}
                              fill
                              className="object-cover"
                          />
                        </div>
                      </Link>
                  ) : (
                      <div className="mb-6 relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-accent/20 group-hover:border-accent transition-colors">
                        <Image
                            src={speaker.image}
                            alt={speaker.name}
                            fill
                            className="object-cover"
                        />
                      </div>
                  )}

                  <div className="text-center">
                    <div className="inline-block bg-accent/10 text-accent text-xs font-bold px-2 py-1 rounded mb-3">
                      {speaker.week}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{speaker.name}</h3>
                    <p className="text-sm text-muted-foreground">{speaker.role}</p>
                    <p className="text-sm font-semibold text-foreground/80 mb-4">@{speaker.company}</p>

                    <p className="text-xs text-muted-foreground italic border-t border-border pt-4">
                      Topic: &quot;{speaker.topic}&quot;
                    </p>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
  )
}
