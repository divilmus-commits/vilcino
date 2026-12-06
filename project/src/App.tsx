import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import Advantages from '@/components/Advantages';
import Process from '@/components/Process';
import ContactForm from '@/components/ContactForm';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Advantages />
        <Process />
        <ContactForm />
      </main>
    </div>
  );
}

export default App;
