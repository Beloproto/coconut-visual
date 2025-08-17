import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { useRouter } from "../Router";
import { ArrowLeft, Linkedin, Twitter, Github } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

// Import founder profile pictures
import ayemouLoicYvanPhoto from 'figma:asset/8b29dd5912688c86ad45d9f4e0c128b8c4134c8a.png';
import marieRodriguezPhoto from 'figma:asset/458727c538137bd423dfed940fab526b7543cf3c.png';
import jamesParkPhoto from 'figma:asset/df262ed7398be254a66cdc2cc6c008debc2af527.png';

export function TeamPage() {
  const { navigateTo } = useRouter();

  const handleCTAClick = () => {
    window.open('https://calendar.app.google/9ZSD7cqMXBgWkSvD8', '_blank');
  };

  const founders = [
    {
      name: "Ayémou Loïc-Yvan",
      role: "Blockchain Project Manager",
      bio: "Blockchain Project Manager. +10 Ans en Communication & Développement des Marques",
      image: ayemouLoicYvanPhoto,
      achievements: ["Operations Manager at Binance", "Country Manager Izichange", "Développeur Smart Contract RUST"],
      social: { twitter: "#", linkedin: "#", github: "#" }
    },
    {
      name: "Patrick Yeboue",
      role: "CEO Bit Trading Edu",
      bio: "Web3 & Blockchain Project Manager",
      image: marieRodriguezPhoto,
      achievements: ["Binance Crypto Académie", "+100 Étudiants Formés", "DeFi Expert"],
      social: { twitter: "#", linkedin: "#", github: "#" }
    },
    {
      name: "Souleymane Ouattara",
      role: "CEO Africa Web3 Academy",
      bio: "Développeur Web3 & Mobile. Développeur Blockchain",
      image: jamesParkPhoto,
      achievements: ["Dapps", "Securité", "Audit Smart Contract"],
      social: { twitter: "#", linkedin: "#" }
    }
  ];

  const mentors = [
    {
      name: "Fofana Lassina",
      role: "Special Advisor",
      company: "Biwari",
      expertise: ["Protocol Design", "Consensus Mechanisms"],
      image: "vitalik buterin ethereum"
    },
    {
      name: "Jebbar Marouane",
      role: "DeFi Mentor",
      company: "Wakama",
      expertise: ["VCs", "Governance"],
      image: "team defi expert"
    },
    {
      name: "Kacou Andy",
      role: "DeFi Mentor",
      company: "Smarts Web Workers",
      expertise: ["Layer 2", "Scaling Solutions"],
      image: "team infrastructure expert"
    },
    {
      name: "Hanné Farhat",
      role: "Blockchain Expert",
      company: "Scalar Capital",
      expertise: ["Tokenomics", "NFT & Art"],
      image: "team investment expert"
    },
    {
      name: "Tine Antonio",
      role: "Community Builder",
      company: "Block Bridge",
      expertise: ["Product Strategy", "Network States"],
      image: "team strategy advisor"
    },
    {
      name: "Steve Tiwa",
      role: "DeFi Expert",
      company: "DeFi",
      expertise: ["Digital Assets", "Regulatory"],
      image: "team regulatory expert"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-background via-background to-accent/20">
        <div className="container mx-auto px-4">
          <Button 
            variant="outline" 
            onClick={() => navigateTo('home')}
            className="mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Accueil
          </Button>
          
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              👥 Découvrez l'Équipe
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Découvrez Notre Équipe
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Apprenez auprès des pionniers du secteur et des entrepreneurs à succès 
              qui ont construit l'écosystème Web3 auquel vous allez adhérer. 
            </p>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Founders</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Les entrepreneurs visionnaires et leaders techniques qui façonnent l'avenir du Web3 en Afrique
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {founders.map((founder, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-accent">
                    <ImageWithFallback
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{founder.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">
                    {founder.role}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {founder.bio}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Key Achievements:</h4>
                    {founder.achievements.map((achievement, achIndex) => (
                      <Badge key={achIndex} variant="secondary" className="text-xs mr-1 mb-1">
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex justify-center space-x-3 pt-2">
                    {founder.social.twitter && (
                      <a href={founder.social.twitter} className="text-muted-foreground hover:text-primary">
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {founder.social.linkedin && (
                      <a href={founder.social.linkedin} className="text-muted-foreground hover:text-primary">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {founder.social.github && (
                      <a href={founder.social.github} className="text-muted-foreground hover:text-primary">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Mentors */}
      <section className="py-16 bg-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Mentors</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Bénéficiez des conseils des acteurs et des entreprises Web3 les plus influents de notre écosystème
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {mentors.map((mentor, index) => (
              <Card key={index} className="hover:border-primary/20 transition-colors">
                <CardHeader className="text-center pb-4">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden bg-accent">
                    <ImageWithFallback
                      src=""
                      alt={mentor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg">{mentor.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {mentor.role} at {mentor.company}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {mentor.expertise.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Vous souhaitez rejoindre notre équipe ?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Nous recherchons constamment des talents passionnés pour contribuer à former la prochaine génération de builders Web3 en Afrique.
          </p>
          <Button size="lg" onClick={handleCTAClick}>
            Découvrir Plus
          </Button>
        </div>
      </section>
    </div>
  );
}