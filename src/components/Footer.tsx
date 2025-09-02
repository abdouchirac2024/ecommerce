import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      {/* Newsletter Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">
            Restez connecté avec AFRICA MARKET 📧
          </h3>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Recevez nos offres exclusives et nouveautés en premier !
          </p>
          
          <div className="max-w-md mx-auto flex gap-4">
            <Input
              type="email"
              placeholder="Votre adresse email"
              className="bg-card text-foreground border-none"
            />
            <Button variant="secondary" className="whitespace-nowrap">
              S'inscrire
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <a href="/" className="flex items-center gap-2">
                <div className="text-2xl font-bold text-primary">
                  AFRICA MARKET
                </div>
                <div className="text-primary text-xl">🛍️💰</div>
              </a>
            </div>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Votre marketplace africain de confiance. Nous proposons les meilleurs produits 
              d'Afrique avec une garantie de qualité et un service client exceptionnel.
            </p>

            <div className="flex gap-4">
              <Button 
                size="sm" 
                variant="outline" 
                className="p-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="p-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="p-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Liens Rapides</h4>
            <nav className="space-y-3">
              {[
                'À propos', 'Nos Services', 'Politique de Livraison', 
                'Retours & Remboursements', 'FAQ', 'Blog'
              ].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Catégories</h4>
            <nav className="space-y-3">
              {[
                'Électronique', 'Mode & Vêtements', 'Beauté & Santé', 
                'Sport & Loisirs', 'Maison & Jardin', 'Automobile'
              ].map((category) => (
                <a
                  key={category}
                  href="#"
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {category}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Contactez-nous</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium">Adresse</div>
                  <div className="text-sm text-muted-foreground">
                    Douala, Cameroun<br />
                    Quartier Akwa, Rue de la Joie
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">Téléphone</div>
                  <a 
                    href="tel:+237651711545" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    +237 6 51 71 15 45
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">Email</div>
                  <a 
                    href="mailto:contact@africamarket.com" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    contact@africamarket.com
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="mt-6 p-4 bg-muted rounded-lg">
              <div className="font-medium mb-2">Heures d'ouverture</div>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>Lun - Ven: 8h00 - 20h00</div>
                <div>Sam: 9h00 - 18h00</div>
                <div>Dim: 10h00 - 16h00</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t bg-muted">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2024 AFRICA MARKET. Tous droits réservés.
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Fait avec</span>
              <Heart className="h-4 w-4 text-destructive fill-current" />
              <span>en Afrique</span>
            </div>

            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Conditions d'utilisation
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Confidentialité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;