import { ImageWithFallback } from "./figma/ImageWithFallback";

// Import partner logos
import technologieBlockchainLogo from 'figma:asset/ed0d048e9d5b06191fd074467360057df2702c87.png';
import bitTradingEduLogo from 'figma:asset/b0b38b936db1d5033f8ec1ab9798cd71149cae7f.png';
import africaWeb3AcademyLogo from 'figma:asset/90de3501389c0b100eea9d418d0ee4c2ba0c628d.png';
import stellarLogo from 'figma:asset/4bffe3a2c5c25bf993cd0c3bd511dea6f0077908.png';
import biwariLogo from 'figma:asset/6d968849f41d611393634704c3fa3c44c4e1e0ba.png';
import smartsWebWorkersLogo from 'figma:asset/9136608a9edb40e6bbfa62064785362c7d44f01e.png';

export function Partners() {
  const partners = [
    {
      name: "La Technologie Blockchain en Afrique Francophone",
      logo: technologieBlockchainLogo,
      description: "Blockchain Technology Initiative"
    },
    {
      name: "Bit Trading Edu", 
      logo: bitTradingEduLogo,
      description: "Cryptocurrency Education Platform"
    },
    {
      name: "Africa Web3 Academy",
      logo: africaWeb3AcademyLogo, 
      description: "Web3 Education for Africa"
    },
    {
      name: "Stellar",
      logo: stellarLogo,
      description: "Global Blockchain Payment Network"
    },
    {
      name: "Biwari",
      logo: biwariLogo,
      description: "Digital Innovation Platform"
    },
    {
      name: "Smarts Web Workers",
      logo: smartsWebWorkersLogo,
      description: "Africa-focused Web Development"
    }
  ];

  // Duplicate partners multiple times for seamless loop
  const duplicatedPartners = [...partners, ...partners, ...partners, ...partners];

  return (
    <section className="py-16 bg-accent/5 border-y border-border/40 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
            Nos Partenaires de Confiance
          </p>
          <h2 className="text-2xl md:text-3xl mb-4">
            Nos Partenaires & Collaborateurs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nous collaborons étroitement avec des organisations leaders dans l'écosystème Web3 africain pour offrir une expérience pratique et des opportunités concrètes
          </p>
        </div>

        {/* Sliding Partners */}
        <div className="relative">
          <div 
            className="flex animate-scroll"
            style={{
              animation: 'scroll 20s linear infinite'
            }}
          >
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 px-8 mx-6"
              >
                <div className="flex flex-col items-center justify-center h-32 group hover:scale-105 transition-transform duration-300">
                  <div className="w-24 h-20 flex items-center justify-center mb-3 bg-background rounded-xl border border-border/20 group-hover:border-border/40 transition-all shadow-sm p-2">
                    <ImageWithFallback
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="text-center max-w-[160px]">
                    <div className="font-medium text-sm text-foreground group-hover:text-primary transition-colors leading-tight">
                      {partner.name}
                    </div>
                    <div className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1">
                      {partner.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Fade gradients */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-accent/5 to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-accent/5 to-transparent pointer-events-none"></div>
        </div>

        {/* Partnership stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">6+</div>
            <div className="text-sm text-muted-foreground">Partenaires Stratégiques</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">400+</div>
            <div className="text-sm text-muted-foreground">Profils Encadrés</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">+100</div>
            <div className="text-sm text-muted-foreground">Heures de Coaching</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">
            Vous souhaitez devenir partenaire ?
          </p>
          <button className="text-primary hover:text-primary/80 transition-colors font-medium text-sm">
            Devenir Partenaire →
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}