export default function DonateSection() {
  return (
    <section id="donate" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-8">Donate</h2>
        <p className="text-lg text-muted-foreground mb-6">Here are our bank details</p>
        <div className="bg-background rounded-lg p-8 shadow-lg text-left space-y-3">
          <p className="text-lg"><span className="font-semibold">Account Name:</span> ECOCULTURE 360 INITIATIVE</p>
          <p className="text-lg"><span className="font-semibold">Bank Name:</span> UBA</p>
          <p className="text-lg"><span className="font-semibold">Account Number:</span> 1028818145</p>
        </div>
      </div>
    </section>
  );
}
