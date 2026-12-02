import OhmCalculator from "@/components/OhmCalculator";
// Array of my three card objects. Easy to add more if i want to expand. For example power. 
const concepts = [
  { name: "Voltage", symbol: "V", unit: "volts", definition: "The electrical pressure that pushes current through a circuit.", analogy: "Water pressure in the pipe." },
  { name: "Current", symbol: "I", unit: "amps", definition: "The flow of electric charge through a circuit.", analogy: "How much water flows through the pipe." },
  { name: "Resistance", symbol: "R", unit: "ohms (Ω)", definition: "Anything that opposes the flow of current.", analogy: "A narrow pipe that slows the water down." }
];



// This is the main page of the app. next js uses this page as the defualt route. The defualt is a server component. Thats why i imported the ohm calculator as a client component.
export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6">
      {/* HERO Section  My eye grabbing section that introduces the topic */}
      <header className = "pt-24 pb-12 text-center">
        <h1 className = "text-5xl font-bold text-voltage">Ohm&apos;s Law Basics</h1>
        <p className = "text-muted text-lg mt-4">Voltage, current and resistance explained simply, plus a calculator to solve for the one you&apos;re missing.</p>
        <a href="#calculator" className = "inline-block mt-8 px-6 py-3 rounded-lg bg-copper text-panel font-semibold hover:opacity-90">Try the calculator</a>
      </header>

      {/* CARDS Whats a site without three cards? */}
      <section id="basics" className = "py-16">
        <h2 className ="text-3xl font-bold text-voltage text-center mb-4">The Big Three</h2>
        <p className ="text-muted text-center mb-12">Every circuit comes down to three values. Picture water in a pipe.</p>
       <div className ="grid gap-6 md:grid-cols-3">
       {/* Each card is built from the array of objests at the top of the page i want to scalability  */}
        {concepts.map((concept) => (
            <article key={concept.name} className = "bg-card rounded-xl space-y-2 p-6 border border-copper/30">
            <h3 className ="text-xl font-semibold text-copper">{concept.name}</h3>
            <p className ="text-voltage">{concept.symbol} · {concept.unit}</p>
            <p className ="text-muted">{concept.definition}</p>
            <p className ="text-muted italic">{concept.analogy}</p>
            </article>
        ))}
        </div>
      </section>

      {/*CALCULATOR */}
      <section id="calculator"  className = "py-16">
        <h2 className = "text-3xl font-bold text-voltage text-center mb-4">Ohm&apos;s Law Calculator</h2>
        <p className="text-muted text-center">Enter any two values and solve for the third.</p>
        <p className="text-voltage text-center mt-2 mb-12">V = I × R · I = V ÷ R · R = V ÷ I</p>
        
        {/* imported this client side component */}
        <OhmCalculator/> 
      </section>

      {/*FOOTER since i have one page i didnt make this a seperate component */}
       <footer className = "py-8 text-center text-muted text-sm border-t border-card">
        <p>© 2026 Shane Folk · Built with Next.js and Tailwind CSS</p>
      </footer>
    </main>
  );
}