/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  ArrowUpRight, 
  Play, 
  Users, 
  TrendingUp, 
  BookOpen, 
  Lightbulb, 
  Youtube,
  ChevronRight,
  Menu,
  X,
  Sun,
  Moon
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { FirebaseProvider, useFirebase } from "./components/FirebaseProvider";
import ErrorBoundary from "./components/ErrorBoundary";
import { auth, googleProvider, signInWithPopup, signOut, db, collection, onSnapshot, query, orderBy, limit, OperationType, handleFirestoreError } from "./firebase";

const Navbar = ({ theme, toggleTheme }: { theme: string, toggleTheme: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading } = useFirebase();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[var(--bg-color)]/80 backdrop-blur-md border-b border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.a 
          href="#" 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-4 cursor-pointer group"
        >
          <img 
            src={theme === 'dark' ? "/images/Cornerstone S (1).png" : "/images/Cornerstone S.png"} 
            alt="Cornerstone Cases Logo" 
            className="h-16 w-auto object-contain transition-transform group-hover:rotate-2"
            referrerPolicy="no-referrer"
          />
          <span className="font-black text-xl tracking-tighter uppercase hidden sm:inline group-hover:text-brand-red transition-colors">Cornerstone Cases</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
          <a href="#about" className="hover:text-brand-red transition-colors">About</a>
          <a href="#categories" className="hover:text-brand-red transition-colors">Categories</a>
          <a href="#cases" className="hover:text-brand-red transition-colors">Cases</a>
          <button 
            onClick={toggleTheme}
            className="p-2 hover:bg-brand-red/10 rounded-full transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          {!loading && (
            user ? (
              <div className="flex items-center gap-4">
                <img src={user.photoURL || ""} alt={user.displayName || ""} className="w-8 h-8 rounded-full border border-brand-red" />
                <button onClick={handleLogout} className="hover:text-brand-red transition-colors">Logout</button>
              </div>
            ) : (
              <button onClick={handleLogin} className="hover:text-brand-red transition-colors">Login</button>
            )
          )}
          
          <a href="https://youtube.com" target="_blank" className="bg-brand-red px-6 py-2 hover:bg-white hover:text-brand-black transition-all">Subscribe</a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={toggleTheme}
            className="p-2 hover:bg-brand-red/10 rounded-full transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[var(--bg-color)] border-b border-[var(--border-color)] p-6 flex flex-col gap-4 text-center uppercase font-bold"
        >
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#categories" onClick={() => setIsOpen(false)}>Categories</a>
          <a href="#cases" onClick={() => setIsOpen(false)}>Cases</a>
          {!loading && (
            user ? (
              <button onClick={() => { handleLogout(); setIsOpen(false); }}>Logout</button>
            ) : (
              <button onClick={() => { handleLogin(); setIsOpen(false); }}>Login</button>
            )
          )}
          <a href="https://youtube.com" target="_blank" className="bg-brand-red py-3">Subscribe</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = ["/images/aa3.jpg", "/images/aa2.jpg", "/images/adis abab.jpg"];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">
      {/* Immersive Addis Ababa Background Slideshow (GIF Mode) */}
      <motion.div 
        style={{ scale, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-color)]/60 via-[var(--bg-color)]/80 to-[var(--bg-color)] z-10" />
        <div className="relative w-full h-full">
          {images.map((img, index) => (
            <motion.img
              key={img}
              src={img}
              alt={`Addis Ababa Skyline ${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: currentImageIndex === index ? 0.4 : 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
      </motion.div>

      <motion.div 
        style={{ y, opacity: useTransform(scrollYProgress, [0, 0.3], [0.1, 0]) }}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
      >
        <h1 className="text-[25vw] font-black text-stroke leading-none select-none">ADDIS</h1>
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-brand-red px-4 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] mb-6">
            Ethiopia's Intellectual Hub
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] mb-8 tracking-tighter">
            DECODING THE <br />
            <span className="text-brand-red">STRATEGY</span> OF <br />
            SUCCESS.
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-white/60 mb-10 font-light px-4">
            Deep dives into business, science, and leadership. Inspired by global thinkers, 
            tailored for the heart of Addis Ababa.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6">
            <a 
              href="https://youtube.com" 
              className="w-full sm:w-auto group relative bg-[var(--text-color)] text-[var(--bg-color)] px-10 py-4 font-black uppercase tracking-tighter flex items-center justify-center gap-2 overflow-hidden transition-transform active:scale-95"
            >
              <span className="relative z-10">Start Learning</span>
              <Play className="relative z-10 w-5 h-5 fill-current" />
              <motion.div 
                className="absolute inset-0 bg-brand-red translate-y-full group-hover:translate-y-0 transition-transform duration-300"
              />
            </a>
            <a 
              href="#cases" 
              className="w-full sm:w-auto px-10 py-4 border border-[var(--border-color)] font-black uppercase tracking-tighter hover:bg-[var(--text-color)]/5 transition-all active:scale-95 text-center"
            >
              Browse Cases
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-0 w-full overflow-hidden whitespace-nowrap border-y border-[var(--border-color)] py-4 bg-[var(--bg-color)]/50 backdrop-blur-sm">
        <div className="flex animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-[10px] sm:text-sm font-bold uppercase tracking-widest mx-10 opacity-50">
              Business • Science • Leadership • Strategy • Innovation • Addis Ababa
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

const CategoryCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="group p-8 border border-[var(--border-color)] bg-[var(--card-bg)] hover:border-brand-red transition-all duration-500 relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 -mr-12 -mt-12 rounded-full group-hover:scale-150 transition-transform duration-700" />
    <Icon className="w-12 h-12 text-brand-red mb-6" />
    <h3 className="text-2xl mb-4">{title}</h3>
    <p className="text-[var(--muted-text)] text-sm leading-relaxed mb-6">
      {description}
    </p>
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest group-hover:text-brand-red transition-colors">
      Explore Category <ChevronRight className="w-4 h-4" />
    </div>
  </motion.div>
);

const Categories = () => (
  <section id="categories" className="py-20 md:py-32 bg-[var(--bg-color)] relative">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl md:text-7xl mb-6 leading-tight">THE CORE <br /><span className="text-brand-red">PILLARS</span></h2>
          <p className="text-[var(--muted-text)] text-sm sm:text-base">We break down complex subjects into actionable insights, helping you navigate the modern world with clarity and purpose.</p>
        </div>
        <div className="text-right hidden lg:block">
          <span className="text-6xl md:text-8xl font-black text-stroke">01</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <CategoryCard 
          icon={TrendingUp}
          title="Business"
          description="Analyzing market trends, case studies of successful Ethiopian enterprises, and global economic shifts."
          delay={0.1}
        />
        <CategoryCard 
          icon={BookOpen}
          title="Science"
          description="Exploring the latest breakthroughs in technology, biology, and physics, explained for everyone."
          delay={0.2}
        />
        <CategoryCard 
          icon={Lightbulb}
          title="Leadership"
          description="Developing the mindset and skills required to lead teams, organizations, and yourself to greatness."
          delay={0.3}
        />
      </div>
    </div>
  </section>
);

const CaseStudy = (props: any) => {
  const { item } = props;
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-video overflow-hidden mb-6 bg-[var(--text-color)]/5">
        <img 
          src={item.thumbnailUrl || item.image || "https://picsum.photos/seed/case/800/450"} 
          alt={item.title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[var(--bg-color)]/40 group-hover:bg-transparent transition-colors" />
        <div className="absolute bottom-4 right-4 bg-brand-red text-white text-[10px] font-bold px-2 py-1">
          {item.duration || "10:00"}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 bg-[var(--text-color)] rounded-full flex items-center justify-center">
            <Play className="text-[var(--bg-color)] fill-current w-6 h-6 ml-1" />
          </div>
        </div>
      </div>
      <span className="text-brand-red text-[10px] font-bold uppercase tracking-widest mb-2 block">{item.category}</span>
      <h4 className="text-xl group-hover:text-brand-red transition-colors">{item.title}</h4>
    </motion.div>
  );
};

const Cases = () => {
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useFirebase();

  useEffect(() => {
    const q = query(collection(db, "cases"), orderBy("publishDate", "desc"), limit(6));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const casesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCases(casesData);
      setLoading(false);
    }, (error) => {
      setLoading(false);
      console.warn("Firestore access restricted or failed:", error.message);
    });

    return () => unsubscribe();
  }, []);

  const fallbackCases = [
    {
      id: "1",
      title: "The Rise of Ethiopian Fintech: A Case Study",
      category: "Business",
      image: "/images/aa2.jpg",
      duration: "15:24"
    },
    {
      id: "2",
      title: "Quantum Computing Explained in 10 Minutes",
      category: "Science",
      image: "https://picsum.photos/seed/quantum/800/450",
      duration: "10:05"
    },
    {
      id: "3",
      title: "Leadership Lessons from Great African Kings",
      category: "Leadership",
      image: "https://picsum.photos/seed/kings/800/450",
      duration: "18:40"
    }
  ];

  const displayCases = cases.length > 0 ? cases : fallbackCases;

  return (
    <section id="cases" className="py-20 md:py-32 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 md:mb-16 gap-4">
          <h2 className="text-3xl sm:text-4xl md:text-6xl uppercase font-black tracking-tighter">LATEST <span className="text-brand-red">CASES</span></h2>
          <a href="https://youtube.com" target="_blank" className="flex items-center gap-2 text-[10px] sm:text-sm font-bold uppercase tracking-widest hover:text-brand-red transition-colors group">
            View All on YouTube <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-red"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {displayCases.map((item) => (
              <CaseStudy key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-32 bg-brand-red text-white overflow-hidden relative">
    <motion.div 
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -right-20 -bottom-20 w-80 h-80 border-[40px] border-white/10 rounded-full"
    />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
      <h2 className="text-5xl md:text-8xl mb-8 leading-none">JOIN THE <br />INTELLECTUAL <br />REVOLUTION.</h2>
      <p className="max-w-xl mx-auto mb-12 text-white/80 font-medium">
        Subscribe to Cornerstone Cases and be part of a community that values knowledge, 
        critical thinking, and progress.
      </p>
      <a 
        href="https://youtube.com" 
        target="_blank"
        className="inline-flex items-center gap-4 bg-brand-black text-white px-12 py-6 font-black uppercase tracking-tighter hover:bg-white hover:text-brand-black transition-all group"
      >
        <Youtube className="w-8 h-8 group-hover:scale-110 transition-transform" />
        <span className="text-2xl">Subscribe on YouTube</span>
      </a>
      
      <div className="mt-20 flex justify-center gap-12 opacity-50">
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black">50K+</span>
          <span className="text-[10px] uppercase tracking-widest font-bold">Subscribers</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black">2M+</span>
          <span className="text-[10px] uppercase tracking-widest font-bold">Total Views</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black">100+</span>
          <span className="text-[10px] uppercase tracking-widest font-bold">Case Studies</span>
        </div>
      </div>
    </div>
  </section>
);

const Footer = ({ theme }: { theme: string }) => (
  <footer className="py-20 bg-[var(--bg-color)] border-t border-[var(--border-color)]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <motion.a 
            href="#" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-4 mb-6 cursor-pointer group"
          >
            <img 
              src={theme === 'dark' ? "/images/Cornerstone S (1).png" : "/images/Cornerstone S.png"} 
              alt="Cornerstone Cases Logo" 
              className="h-14 w-auto object-contain transition-transform group-hover:rotate-2"
              referrerPolicy="no-referrer"
            />
            <span className="font-black text-xl tracking-tighter uppercase group-hover:text-brand-red transition-colors">Cornerstone Cases</span>
          </motion.a>
          <p className="text-[var(--muted-text)] max-w-sm mb-8">
            Empowering the Ethiopian youth through high-quality educational content 
            focused on the intersections of business, science, and leadership.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 border border-[var(--border-color)] flex items-center justify-center hover:bg-brand-red transition-colors"><Youtube className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 border border-[var(--border-color)] flex items-center justify-center hover:bg-brand-red transition-colors"><Users className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h5 className="font-bold uppercase tracking-widest mb-6 text-sm">Navigation</h5>
          <ul className="flex flex-col gap-4 text-[var(--muted-text)] text-sm">
            <li><a href="#" className="hover:text-[var(--text-color)] transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-[var(--text-color)] transition-colors">About</a></li>
            <li><a href="#categories" className="hover:text-[var(--text-color)] transition-colors">Categories</a></li>
            <li><a href="#cases" className="hover:text-[var(--text-color)] transition-colors">Case Studies</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold uppercase tracking-widest mb-6 text-sm">Contact</h5>
          <ul className="flex flex-col gap-4 text-[var(--muted-text)] text-sm">
            <li>hello@cornerstonecases.com</li>
            <li>Addis Ababa, Ethiopia</li>
            <li>+251 911 000 000</li>
          </ul>
        </div>
      </div>
      
      <div className="pt-10 border-t border-[var(--border-color)] flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-[var(--muted-text)]">
        <p>© 2026 Cornerstone Cases. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-[var(--text-color)]">Privacy Policy</a>
          <a href="#" className="hover:text-[var(--text-color)]">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

const MainContent = () => {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.toggle('light', newTheme === 'light');
  };

  return (
    <div className={`min-h-screen selection:bg-brand-red selection:text-white transition-colors duration-300`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <section id="about" className="py-20 md:py-32 border-y border-[var(--border-color)]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="absolute -top-6 -left-6 md:-top-10 md:-left-10 w-24 h-24 md:w-40 md:h-40 bg-brand-red/10 -z-10" />
                <img 
                  src="/images/adis abab.jpg" 
                  alt="Addis Ababa Cityscape" 
                  className="w-full aspect-[4/5] object-cover grayscale red-box-shadow"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-[var(--bg-color)]/80 backdrop-blur-sm p-4 border-l-2 border-brand-red hidden sm:block">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-[var(--muted-text)]">Location</p>
                  <p className="text-sm font-black uppercase">Addis Ababa, ET</p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-6 block">Our Mission</span>
                <h2 className="text-4xl sm:text-5xl md:text-7xl mb-8">THINK <br />DIFFERENTLY.</h2>
                <p className="text-[var(--muted-text)] text-base sm:text-lg mb-8 leading-relaxed">
                  Cornerstone Cases is the Ethiopian evolution of intellectual storytelling. 
                  We believe that the future of Ethiopia lies in the hands of those who 
                  understand the mechanics of the world.
                </p>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 border border-brand-red flex items-center justify-center shrink-0">
                      <span className="text-brand-red font-bold">01</span>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl mb-2">Contextualized Knowledge</h4>
                      <p className="text-[var(--muted-text)] text-sm">We don't just translate global concepts; we adapt them to the unique Ethiopian landscape and the vibrant energy of Addis.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 border border-brand-red flex items-center justify-center shrink-0">
                      <span className="text-brand-red font-bold">02</span>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl mb-2">Visual Storytelling</h4>
                      <p className="text-[var(--muted-text)] text-sm">Complex data visualized through high-quality motion graphics and immersive narratives that resonate with our audience.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Categories />
        <Cases />
        <CTA />
      </main>
      <Footer theme={theme} />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <MainContent />
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
