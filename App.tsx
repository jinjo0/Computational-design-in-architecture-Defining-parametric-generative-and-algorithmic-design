import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Box, 
  Code2, 
  Cpu, 
  Layers, 
  ArrowRight, 
  ChevronDown, 
  Terminal,
  Database,
  Pencil,
  Zap
} from 'lucide-react';
import { useState, useRef } from 'react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center backdrop-blur-md bg-arch-dark/50 border-b border-white/5">
    <div className="text-xl font-serif font-bold tracking-widest text-white">
      CD<span className="text-gold">.</span>ARCH
    </div>
    <div className="hidden md:flex gap-8 text-xs tracking-widest uppercase font-sans font-medium text-gray-400">
      <a href="#about" className="hover:text-gold transition-colors">Definition</a>
      <a href="#pillars" className="hover:text-gold transition-colors">Pillars</a>
      <a href="#taxonomy" className="hover:text-gold transition-colors">Taxonomy</a>
      <a href="#cases" className="hover:text-gold transition-colors">Cases</a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 architectural-grid">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="max-w-4xl"
    >
      <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">The Computational Turn</span>
      <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">
        Architecture of <br />
        <span className="italic font-normal">Computation.</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
        Beyond the electronic drafting board. Defining the paradigm shift from digital tools to computational design processes.
      </p>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 animate-bounce"
    >
      <ChevronDown className="text-gold" size={32} />
    </motion.div>
  </section>
);

const Comparison = () => (
  <section id="about" className="py-24 px-6 md:px-12 bg-arch-gray/30">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -50 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-8">Process over <span className="text-gold">Tool.</span></h2>
        <p className="text-gray-400 leading-relaxed mb-6">
          While often used interchangeably, there is a fundamental philosophical distinction between how we use machines in the design studio.
        </p>
      </motion.div>
      
      <div className="grid gap-6">
        <div className="p-8 border border-white/10 bg-arch-dark/50 hover:border-gold/30 transition-all rounded-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 rounded-full bg-white/5"><Pencil className="text-gray-400" size={20} /></div>
            <h3 className="text-xl font-medium text-white">Digital Design (DD)</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">The computer as an <strong>electronic drawing board</strong>. Focus on representation and CAD-based manual drafting without explicit computational logic.</p>
          <div className="text-[10px] font-mono text-gray-600 bg-white/5 p-2 rounded">
            REPRESENTATION • MANUAL DRAFTING • CAD
          </div>
        </div>
        
        <div className="p-8 border border-gold/20 bg-arch-dark/50 hover:border-gold/50 transition-all rounded-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 rounded-full bg-gold/10"><Cpu className="text-gold" size={20} /></div>
            <h3 className="text-xl font-medium text-white">Computational Design (CD)</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">A process that leverages <strong>computational capabilities</strong> to solve problems, manage information, and automate complex procedures through deduction and abstraction.</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-[10px] font-mono text-gold-dark bg-gold/5 p-2 rounded flex items-center gap-1">
              <ArrowRight size={8} /> AUTOMATED FEEDBACK
            </div>
            <div className="text-[10px] font-mono text-gold-dark bg-gold/5 p-2 rounded flex items-center gap-1">
              <ArrowRight size={8} /> DEDUCTION/ABSTRACTION
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PillarCard = ({ title, prefix, description, icon: Icon, features }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="relative p-8 bg-arch-gray/50 border border-white/5 rounded-sm overflow-hidden group"
  >
    <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-all"></div>
    <div className="mb-8">
      <Icon className="text-gold mb-6" size={40} />
      <span className="text-xs font-mono text-gold-dark uppercase tracking-widest block mb-2">{prefix}</span>
      <h3 className="text-3xl font-serif text-white mb-4">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-8">{description}</p>
    </div>
    <div className="space-y-3">
      {features.map((f: string, i: number) => (
        <div key={i} className="flex items-start gap-2 text-xs text-gray-500 font-mono">
          <span className="text-gold mt-1">•</span>
          {f}
        </div>
      ))}
    </div>
  </motion.div>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const ThreePillars = () => (
  <section id="pillars" className="py-24 px-6 md:px-12 relative">
    <div className="max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">The Three Pillars</h2>
        <div className="h-1 w-24 bg-gold"></div>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-8"
      >
        <motion.div variants={itemVariants}>
          <PillarCard 
            title="Parametric Design"
            prefix="PD"
            icon={Layers}
            description="Geometric relationships defined by rules and constraints that automatically update when a parameter is changed."
            features={[
              "Relational Consistency",
              "Automatic Propagation",
              "BIM Integration",
              "Rule-Based Form"
            ]}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <PillarCard 
            title="Generative Design"
            prefix="GD"
            icon={Zap}
            description="A system that produces multiple potential solutions, often using evolutionary algorithms inspired by nature."
            features={[
              "System Over Object",
              "Evolutionary Selection",
              "Autonomous Discovery",
              "Happy Accidents"
            ]}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <PillarCard 
            title="Algorithmic Design"
            prefix="AD"
            icon={Terminal}
            description="Direct manipulation through code. Sets of mathematical instructions used to generate architectural models."
            features={[
              "Traceable Logic",
              "Direct Control",
              "Explicit Instruction",
              "Abstract Modeling"
            ]}
          />
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const TaxonomySection = () => (
  <section id="taxonomy" className="py-24 px-6 md:px-12 bg-arch-gray/20 overflow-hidden">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square flex items-center justify-center">
          {/* Abstract Venn Diagram Representation */}
          <div className="absolute w-64 h-64 border-2 border-gold/30 rounded-full flex items-center justify-center">
             <span className="text-gold font-mono text-xs absolute top-4">GD</span>
             <div className="w-40 h-40 border-2 border-gold/60 rounded-full flex items-center justify-center bg-gold/5">
                <span className="text-gold font-mono text-xs">AD</span>
             </div>
          </div>
          <div className="absolute w-64 h-64 border-2 border-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 left-3/4 top-3/4 bg-white/5 backdrop-blur-sm shadow-2xl flex items-center justify-center">
             <span className="text-white font-mono text-xs">PD</span>
          </div>
          <div className="absolute text-[10px] font-mono text-gold-light mt-48 ml-48 bg-arch-dark p-2 border border-gold/30">
            Intersection: Computational Logic
          </div>
        </div>
        
        <div>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-8">The Proposed <span className="text-gold italic">Taxonomy.</span></h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="text-gold font-mono text-lg">01</span>
              <p className="text-sm text-gray-400"><strong>AD is a subset of GD:</strong> All algorithmic design is generative, but only GD processes with clear <strong>traceability</strong> are considered AD.</p>
            </div>
            <div className="flex gap-4">
              <span className="text-gold font-mono text-lg">02</span>
              <p className="text-sm text-gray-500"><strong>PD is Orthogonal:</strong> Parametric design can exist independently (e.g., manual BIM) or intersect with code-driven logic (e.g., Grasshopper).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CaseStudy = ({ title, type, description, location, year }: any) => (
  <div className="group border-l border-white/10 pl-8 py-8 hover:border-gold transition-colors">
    <span className="text-xs font-mono text-gold-dark mb-2 block tracking-widest">{year} / {location}</span>
    <h3 className="text-2xl font-serif text-white mb-2">{title}</h3>
    <span className="inline-block px-2 py-1 bg-white/5 text-[10px] text-gray-400 font-mono mb-4 uppercase">{type}</span>
    <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">{description}</p>
  </div>
);

const CaseStudiesSection = () => (
  <section id="cases" className="py-24 px-6 md:px-12 bg-arch-dark relative">
    <div className="max-w-6xl mx-auto">
      <div className="mb-16 flex justify-between items-end">
        <h2 className="text-4xl md:text-6xl font-serif text-white">Case Studies</h2>
        <span className="text-xs font-mono text-gold-dark hidden md:block">Real-World Implementation</span>
      </div>
      
      <div className="grid md:grid-cols-3 gap-12">
        <CaseStudy 
          title="Sagrada Família"
          year="Ongoing"
          location="Barcelona, Spain"
          type="AD + PD"
          description="Mark Burry's work uses algorithms to create structural members where the correlation between program and model is clear and fully parametrized."
        />
        <CaseStudy 
          title="Morpheus Hotel"
          year="2018"
          location="Macau, China"
          type="AD"
          description="Designed by Zaha Hadid Architects, using program codes that generate specific modules with a strong correlation between code and final form."
        />
        <CaseStudy 
          title="Cambridge North Station"
          year="2017"
          location="Cambridge, UK"
          type="GD (Non-PD/AD)"
          description="Stephen Wolfram's Rule 135 (cellular automata) used to generate a facade pattern. Probabilistic search without direct traceability or parametric constraints."
        />
      </div>
    </div>
  </section>
);

const Conclusion = () => (
  <section className="py-24 px-6 md:px-12 bg-arch-gray/40 text-center">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-serif text-white mb-8 italic">Communicating Complexity.</h2>
      <p className="text-gray-400 leading-relaxed mb-12">
        Establishing this taxonomy is not meant to limit creativity but to provide a theoretical basis for the architectural community to communicate more effectively and advance the discipline.
      </p>
      <div className="flex justify-center gap-12 pt-12 border-t border-white/5">
        <div className="text-center">
          <div className="text-2xl font-serif text-white">40+</div>
          <div className="text-[10px] font-mono text-gold-dark uppercase mt-1">Years of Research</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-serif text-white">Infinite</div>
          <div className="text-[10px] font-mono text-gold-dark uppercase mt-1">Design Space</div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5 bg-arch-dark">
    <div className="max-w-6xl mx-auto flex flex-col md:row items-center justify-between gap-8">
      <div className="text-xl font-serif font-bold text-white">
        CD<span className="text-gold">.</span>ARCH
      </div>
      <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest text-center">
        Inspired by "Computational design in architecture: Defining parametric, generative, and algorithmic design" (1978–2018)
      </p>
    </div>
  </footer>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="font-sans">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[60] origin-left"
        style={{ scaleX }}
      />
      <Navbar />
      <Hero />
      <Comparison />
      <ThreePillars />
      <TaxonomySection />
      <CaseStudiesSection />
      <Conclusion />
      <Footer />
    </div>
  );
}
