import { useState } from 'react';
import Header from '@/components/Header';
import SearchDialog from '@/components/SearchDialog';
import { Card } from '@/components/ui/card';
import { Flame, Heart, Sparkles, MapPin } from 'lucide-react';
import kalighatTemple from '@/assets/kalighat-temple.jpeg';
import kaliIdol from '@/assets/kali pic.jpeg';
import templeRitual from '@/assets/temple-ritual.jpg';

const Temple = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/5 to-background">
      <Header onSearchClick={() => setSearchOpen(true)} />

      {/* Hero Section with Temple Image */}
      <section className="relative h-[500px] overflow-hidden">
        <img 
          src={kalighatTemple} 
          alt="Kalighat Temple" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        
        <div className="container mx-auto px-4 relative z-10 h-full flex items-center justify-center">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Flame className="w-10 h-10 text-accent animate-glow drop-shadow-2xl" />
              <h1 className="text-6xl md:text-7xl font-bold text-white drop-shadow-2xl">
                কালীঘাট মন্দির
              </h1>
              <Flame className="w-10 h-10 text-accent animate-glow drop-shadow-2xl" />
            </div>
            <p className="text-3xl md:text-4xl font-semibold text-primary drop-shadow-lg">
              Kalighat Temple, Kolkata
            </p>
            <p className="text-xl md:text-2xl text-foreground/90 italic drop-shadow-lg">
              Where the Divine Feminine Power Resides
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Temple Image Gallery */}
          <div className="grid md:grid-cols-2 gap-6 mb-12 animate-fade-in">
            <div className="relative h-80 rounded-xl overflow-hidden shadow-divine group">
              <img 
                src={kaliIdol} 
                alt="Goddess Kali Idol" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 text-xl font-semibold text-white">Divine Idol of Maa Kali</p>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden shadow-divine group">
              <img 
                src={templeRitual} 
                alt="Temple Ritual Ceremony" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 text-xl font-semibold text-white">Sacred Aarti Ceremony</p>
            </div>
          </div>

          {/* Introduction Card */}
          <Card className="p-8 md:p-12 shadow-divine border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 animate-slide-up">
            <div className="flex items-start gap-4 mb-6">
              <MapPin className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-3xl font-bold mb-4 text-foreground">The Sacred Abode</h2>
                <p className="text-lg leading-relaxed text-card-foreground">
                  Located in Kolkata, Kalighat Temple is one of India's most sacred Shakti Peethas, dedicated to Goddess Kali. 
                  Believed to mark the spot where Sati's right toe fell, it symbolizes divine feminine power. The temple's unique 
                  idol and vibrant rituals attract thousands of devotees daily, especially during Kali Puja and Durga Puja.
                </p>
              </div>
            </div>
          </Card>

          {/* Legend & History */}
          <Card className="p-8 md:p-12 shadow-divine border-accent/30 bg-gradient-to-br from-card via-card to-accent/5 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start gap-4 mb-6">
              <Sparkles className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-3xl font-bold mb-4 text-foreground">The Divine Legend</h2>
                <p className="text-lg leading-relaxed text-card-foreground mb-4">
                  According to Hindu mythology, when Lord Shiva carried the corpse of Sati on his shoulders in grief and rage, 
                  Lord Vishnu used his Sudarshan Chakra to cut the body into 51 pieces to calm Shiva's fury. The places where 
                  these pieces fell became the Shakti Peethas, sacred sites of immense spiritual power.
                </p>
                <p className="text-lg leading-relaxed text-card-foreground">
                  Kalighat marks the spot where the toes of Sati's right foot fell, making it one of the most revered pilgrimage 
                  sites. The very name "Kalighat" is believed to have given Kolkata (formerly Calcutta) its name, showcasing the 
                  deep spiritual roots of this ancient city.
                </p>
              </div>
            </div>
          </Card>

          {/* The Deity */}
          <Card className="p-8 md:p-12 shadow-divine border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-start gap-4 mb-6">
              <Heart className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-3xl font-bold mb-4 text-foreground">The Divine Form</h2>
                <p className="text-lg leading-relaxed text-card-foreground mb-4">
                  The idol of Goddess Kali at Kalighat is unique and powerful. Made of stone, the deity is depicted with three 
                  large eyes, a protruding tongue, and four hands. Her dark complexion represents the eternal night and the 
                  infinite void from which all creation emerges.
                </p>
                <p className="text-lg leading-relaxed text-card-foreground">
                  She stands upon the chest of Lord Shiva, symbolizing the supreme power of Shakti over all existence. Her hands 
                  hold the sword of knowledge, the severed head of ego, and bless devotees with fearlessness and boons. The image 
                  is both fierce and compassionate, destroying evil while protecting her children.
                </p>
              </div>
            </div>
          </Card>

          {/* Rituals & Traditions */}
          <Card className="p-8 md:p-12 shadow-divine border-accent/30 bg-gradient-to-br from-card via-card to-accent/5 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-start gap-4 mb-6">
              <Flame className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-3xl font-bold mb-4 text-foreground">Sacred Rituals</h2>
                <p className="text-lg leading-relaxed text-card-foreground mb-4">
                  The temple witnesses thousands of devotees every day, with special fervor during Kali Puja, Durga Puja, and 
                  Diwali. The rituals performed here are ancient and powerful, involving offerings of red hibiscus flowers, 
                  incense, and traditional prasad.
                </p>
                <p className="text-lg leading-relaxed text-card-foreground mb-4">
                  The evening aarti at Kalighat is a mesmerizing experience, with the sound of bells, conch shells, and devotional 
                  chants filling the air. The temple's atmosphere is charged with divine energy, where devotees come seeking 
                  blessings, fulfillment of wishes, and liberation from suffering.
                </p>
                <p className="text-lg leading-relaxed text-card-foreground">
                  Animal sacrifice, though controversial, remains a traditional practice during certain festivals, symbolizing 
                  the surrender of one's animalistic tendencies to the divine. However, the temple primarily promotes offerings 
                  of flowers, fruits, and devotional service.
                </p>
              </div>
            </div>
          </Card>

          {/* Spiritual Significance */}
          <Card className="p-12 shadow-divine border-primary/40 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold mb-6 text-center text-foreground">The Eternal Message</h2>
            <p className="text-lg leading-relaxed text-center text-card-foreground mb-6">
              Kalighat Temple stands as a testament to the eternal power of the Divine Mother. Here, devotees learn that Kali, 
              though fearsome in appearance, is the ultimate protector and nurturer. She represents the cycle of creation and 
              destruction, reminding us that death is not the end but a transformation.
            </p>
            <p className="text-lg leading-relaxed text-center text-card-foreground">
              In her fierce form, we find compassion. In her darkness, we discover light. At Kalighat, every soul finds 
              solace, strength, and the courage to face life's challenges with divine grace.
            </p>
            <p className="text-2xl font-bold text-center mt-8 text-primary">
              জয় মা কালী 🙏
            </p>
          </Card>
        </div>
      </section>

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onCategorySelect={() => {}}
        onSearch={() => {}}
      />
    </div>
  );
};

export default Temple;