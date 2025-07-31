import Link from 'next/link';
import { Twitter, Instagram, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Image src="/eco-culture-logo.png" alt="EcoCulture Hub Logo" width={200} height={50} />
            <p className="mt-2 text-sm italic">"I am an EcoCulturer."</p>
            <div className="flex space-x-4 mt-4">
              <Link href="#" aria-label="Twitter"><Twitter className="h-6 w-6 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="LinkedIn"><Linkedin className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold font-headline">Explore</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
                  <li><Link href="#projects" className="hover:text-primary transition-colors">Projects</Link></li>
                  <li><Link href="#blog" className="hover:text-primary transition-colors">Stories</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold font-headline">Get Involved</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="#get-involved" className="hover:text-primary transition-colors">Volunteer</Link></li>
                  <li><Link href="#" className="hover:text-primary transition-colors">Partner</Link></li>
                  <li><Link href="#" className="hover:text-primary transition-colors">Donate</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold font-headline">Collaborate</h4>
                <p className="mt-4 text-sm">Want to build something green together? Let's talk.</p>
                <form className="mt-2 flex gap-2">
                  <Input type="email" placeholder="Enter your email" className="bg-background"/>
                  <Button type="submit">Contact</Button>
                </form>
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
