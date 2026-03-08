import Link from 'next/link';
import { Instagram, Linkedin, Facebook, ExternalLink } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Image src="/eco-culture-logo.png" alt="EcoCulture Hub Logo" width={200} height={50} />
            <p className="mt-2 text-sm italic">&quot;I am an EcoCulturer.&quot;</p>
            <div className="flex space-x-4 mt-4">
              <Link href="https://web.facebook.com/profile.php?id=61574498484491" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
              <Link href="https://www.instagram.com/ecoculture_360initiative/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
              <Link href="https://www.linkedin.com/company/ecoculture-360-initiative/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold font-headline">Explore</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
                  <li><Link href="#focus" className="hover:text-primary transition-colors">Our Program Areas</Link></li>
                  <li><Link href="#projects" className="hover:text-primary transition-colors">Project Spotlights</Link></li>
                  <li><Link href="#team" className="hover:text-primary transition-colors">Our Team &amp; Volunteers</Link></li>
                  <li>
                    <Link href="https://drive.google.com/drive/folders/1VtCEEtD4Wvj-GDPdxBO-FhA9AunEw6Xr?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1">
                      Media Files <ExternalLink className="h-3 w-3" />
                    </Link>
                  </li>
                  <li><Link href="/resources" className="hover:text-primary transition-colors">Resources</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold font-headline">Get Involved</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="#get-involved" className="hover:text-primary transition-colors">Volunteer</Link></li>
                  <li><Link href="#donate" className="hover:text-primary transition-colors">Donate</Link></li>
                  <li><Link href="#contact" className="hover:text-primary transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold font-headline">Contact Us</h4>
                <div className="mt-4 space-y-2 text-sm">
                  <p>Have a question? Call us</p>
                  <p className="font-semibold">+2348068745820</p>
                  <p>
                    <Link href="mailto:ecoculture360initiative@gmail.com" className="hover:text-primary transition-colors">
                      ecoculture360initiative@gmail.com
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EcoCulture 360 Initiative. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
