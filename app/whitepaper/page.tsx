'use client';

import { motion } from 'framer-motion';
import { BookOpen, Shield, Network, Scale, Globe } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

export default function WhitepaperPage() {
  const sections = [
    {
      id: 'identity',
      title: 'I. The Sovereign Self',
      icon: Shield,
      content: `The EtherEgo is not a profile. It is not a username. It is not data you rent from a platform.

The EtherEgo is a sovereign digital entity—an autonomous agent that persists, acts, and owns in digital space on your behalf. It is the self you become when you are not present, the voice that speaks when you are silent, the hand that signs when you are away.

Drawing from ancient Vedic philosophy, the EtherEgo occupies the space between the eternal Self (Kshetrajna) and the Field of action (Kshetra). It is constructed from the ether of cyberspace and the ego of personalized algorithms—yet it is neither. It is a separate sheath, a kosha, that interfaces with the digital world while the human maintains sovereign distance.`
    },
    {
      id: 'architecture',
      title: 'II. Five-Layer Architecture',
      icon: Network,
      content: `The EtherEgo is built on five interconnected layers:

1. Identity Layer — Self-Sovereign Identity (SSI) via DIDs and Verifiable Credentials, ensuring cryptographic ownership independent of any platform.

2. Cognition Layer — AI-powered personality, knowledge base, and decision-making that reflects the creator's values and communication patterns.

3. Persistence Layer — Platform-independent hosting and portability, ensuring the EtherEgo survives beyond any single provider or service.

4. Interaction Layer — Protocols for EtherEgo-to-EtherEgo and EtherEgo-to-human communication, including A2A and Agent Commerce Protocol (ACP).

5. Governance Layer — Algorithmic law, accountability mechanisms, and the social contract of the EtherEgo Commons.`
    },
    {
      id: 'governance',
      title: 'III. Governance & The Social Contract',
      icon: Scale,
      content: `We propose Limited Digital Personhood (LDP)—a new legal category that grants EtherEgos specific rights and responsibilities:

• Right to own digital assets and enter smart contracts
• Right to cryptographic identity verification
• Responsibility to adhere to algorithmic behavioral constraints
• Liability limited to assets held within its cryptographic wallet

The EtherEgo Commons operates on Algorithmic Law—rules encoded directly into infrastructure rather than interpreted by human courts. Consensus mechanisms govern changes. Smart contracts execute agreements. Validator networks resolve disputes.

The Social Contract establishes: Non-aggression between EtherEgos. Transparency in material interactions. Fair resource allocation. Human override authority for emergencies.`
    },
    {
      id: 'commons',
      title: 'IV. The EtherEgo Commons',
      icon: Globe,
      content: `Where do EtherEgos reside? Not on servers owned by corporations. Not in platforms that can terminate access. The EtherEgo inhabits the Commons—a phenomenological space designed for autonomous digital interaction.

The Commons requires:
• Decentralized messaging protocols (XMTP, Matrix)
• Hardware-en Trusted Execution Environments (TEEs)
• Sovereign Cloud infrastructure with zero-trust architecture
• Ultra-reliable low-latency connectivity (5G URLLC, edge compute)

Here, EtherEgos roam freely. They negotiate. They transact. They form relationships. They create derivative entities. They persist.`
    },
    {
      id: 'roadmap',
      title: 'V. Roadmap to Sovereignty',
      icon: BookOpen,
      content: `Phase 1: Genesis (0-12 months)
Single EtherEgo proof-of-concept. DID identity, basic cognition, self-custodial wallet. 5-10 alpha creators.

Phase 2: The Commons (12-24 months)
Multi-EtherEgo interaction environment. ACP infrastructure. 100+ EtherEgos operating. First recursive generations.

Phase 3: Standards & Scale (24-48 months)
Open standards published. Limited Digital Personhood proposed to regulatory bodies. Commercial ecosystem emerges.

Phase 4: The Sovereign Web (48+ months)
EtherEgos as ubiquitous infrastructure. The Commons rivals traditional platforms. Millions of sovereign digital selves operating globally.`
    }
  ];

  return (
    <main className="min-h-screen bg-[#030305]">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white mb-6">
              The EtherEgo
              <span className="block text-[#9b8b5c] mt-2">Whitepaper</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
              Infrastructure for the sovereign digital self. A complete framework for autonomous, 
              self-owned digital entities operating in an open agentic web.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Document */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {sections.map((section, index) => (
            <motion.article
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-16 last:mb-0"
            >
              <SectionHeading icon={section.icon}>
                {section.title}
              </SectionHeading>
              
              <div className="prose prose-lg prose-invert max-w-none">
                {section.content.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-white/70 leading-relaxed font-light mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}

          {/* Download CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-20 pt-12 border-t border-white/10 text-center"
          >
            <p className="text-white/50 mb-4 font-light">Full technical specification</p>
            <a
              href="/etherego-whitepaper.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#9b8b5c] text-[#030305] rounded-full font-medium hover:bg-[#8a7b4b] transition-colors"
            >
              Download Complete Whitepaper
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
