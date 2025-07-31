'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }).optional(),
});

const testimonials = [
  { quote: "Volunteering with EcoCulture was life-changing. I met incredible people and made a real difference in my community.", author: "Aisha, Volunteer" },
  { quote: "The training and support are top-notch. I've learned so much about climate action and leadership.", author: "Ben, Youth Leader" },
];

export default function VolunteerForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Thank you for your interest!",
      description: "We've received your submission and will be in touch soon.",
    });
    form.reset();
  }

  return (
    <section id="get-involved" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Join the EcoCulture Volunteer Network</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Become part of a passionate community dedicated to creating sustainable change. As a volunteer, you'll gain valuable skills, receive training, and make a tangible impact.
            </p>
            <div className="mt-8 space-y-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-secondary border-l-4 border-accent">
                  <CardContent className="pt-6">
                    <p className="italic">"{testimonial.quote}"</p>
                    <p className="text-right font-semibold mt-4">- {testimonial.author}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <Card className="p-6 md:p-8 shadow-xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <h3 className="text-2xl font-bold font-headline text-center">Become a Volunteer</h3>
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input placeholder="Jane Doe" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl><Input type="email" placeholder="jane.doe@example.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Why do you want to join? (Optional)</FormLabel>
                      <FormControl><Textarea placeholder="Tell us a bit about your passion for climate action..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg">I'm Ready to Help!</Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    </section>
  );
}
