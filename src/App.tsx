import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Clock, 
  User, 
  Award, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Filter, 
  ArrowUp, 
  FileText, 
  Zap 
} from 'lucide-react';
import { TICKETS, Ticket } from './data';

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const getPriorityClass = (priority: string) => {
  const p = priority.toLowerCase();
  if (p === 'highest' || p === 'high') return 'priority-high';
  if (p === 'medium') return 'priority-medium';
  return 'priority-low';
};

interface TicketCardProps {
  ticket: Ticket;
}

const TicketCard: React.FC<TicketCardProps> = ({ ticket }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`executive-card transition-all duration-500 ${isExpanded ? 'ring-1 ring-executive-gold/20' : ''}`}
    >
      <div 
        className="flex flex-col md:flex-row justify-between items-start gap-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-executive-gold">Reference #{ticket.id}</span>
            <span className="status-badge">{ticket.status}</span>
            <span className={`priority-badge ${getPriorityClass(ticket.priority)}`}>
              {ticket.priority} Priority
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-executive-navy leading-tight hover:text-executive-gold transition-colors">
            {ticket.title}
          </h2>
        </div>
        <div className="flex items-center gap-4 self-end md:self-start">
          <div className="hidden md:block opacity-10">
            <FileText size={48} />
          </div>
          <button className="p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-executive-gold hover:text-white transition-all">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-12 pt-12 border-t border-slate-50">
              <div className="meta-grid">
                <div className="meta-item">
                  <p className="meta-label">Operational Board</p>
                  <p className="meta-value">{ticket.board}</p>
                </div>
                <div className="meta-item">
                  <p className="meta-label">Epic Reference</p>
                  <p className="meta-value">{ticket.epic || 'Not Assigned'}</p>
                </div>
                <div className="meta-item">
                  <p className="meta-label">Deadline</p>
                  <p className="meta-value">{ticket.dueDate}</p>
                </div>
                <div className="meta-item">
                  <p className="meta-label">Final Status</p>
                  <p className="meta-value">{ticket.timeline.finalStatus}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-10">
                  <section className="ticket-section">
                    <h3 className="section-heading">Project Overview</h3>
                    <div className="content-text space-y-3">
                      {ticket.projectOverview.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </section>

                  <section className="ticket-section">
                    <h3 className="section-heading">Client Requirements</h3>
                    <div className="bullet-list">
                      {ticket.clientRequirements.map((req, i) => (
                        <div key={i} className="bullet-item">
                          <div className="bullet-dot" />
                          <p>{req}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="space-y-10">
                  <section className="ticket-section">
                    <h3 className="section-heading">Work Performed</h3>
                    <div className="bullet-list">
                      {ticket.workPerformed.map((work, i) => (
                        <div key={i} className="bullet-item">
                          <CheckCircle2 size={14} className="text-emerald-500 mt-1 shrink-0" />
                          <p>{work}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="ticket-section">
                    <h3 className="section-heading">Skills & Competencies</h3>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {ticket.skillsRequired.map((skill, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white text-[10px] font-bold">
                      {getInitials(ticket.team.reporter)}
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Reporter</p>
                      <p className="text-xs font-semibold text-slate-700">{ticket.team.reporter}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-executive-gold flex items-center justify-center text-white text-[10px] font-bold">
                      {getInitials(ticket.team.assignedTo)}
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Assigned To</p>
                      <p className="text-xs font-semibold text-slate-700">{ticket.team.assignedTo}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Workflow Summary</p>
                  <p className="text-xs font-bold text-executive-navy italic">{ticket.workflowSummary}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredTickets = useMemo(() => {
    return TICKETS.filter(ticket => {
      const matchesSearch = ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           ticket.projectOverview.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesPriority = priorityFilter === 'All' || ticket.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [searchQuery, priorityFilter]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-executive-navy rounded-xl flex items-center justify-center text-white shadow-lg shadow-slate-200">
              <Award size={24} />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-executive-navy tracking-tight">EliteTask</h1>
              <p className="text-[10px] font-bold text-executive-gold uppercase tracking-widest">Enterprise Portfolio</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-executive-gold transition-colors" size={14} />
              <input 
                type="text" 
                placeholder="Search projects..."
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-full text-xs font-medium focus:outline-none focus:ring-2 focus:ring-executive-gold/20 focus:bg-white transition-all w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-slate-400" />
              <select 
                className="text-xs font-bold text-executive-navy uppercase tracking-widest bg-transparent focus:outline-none cursor-pointer"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option value="Highest">Highest</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <button className="hidden md:block px-5 py-2.5 bg-executive-navy text-white text-xs font-bold rounded-lg hover:bg-black transition-all shadow-md">
            Executive Access
          </button>
        </div>
      </nav>

      <main className="executive-container">
        <header className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-6">
              Executive Summary & Project Logs
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-executive-navy mb-8 tracking-tighter">
              Professional <span className="text-executive-gold italic font-serif">Excellence</span> in Digital Production
            </h1>
            <p className="text-slate-500 text-lg max-w-3xl mx-auto leading-relaxed font-medium">
              A comprehensive record of high-fidelity document engineering, PDF development, and strategic task management for global enterprise clients.
            </p>
          </motion.div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 mb-12 lg:hidden">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search projects..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-executive-gold/20 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <Filter size={18} className="text-slate-400" />
            <select 
              className="flex-1 text-sm font-bold text-executive-navy uppercase tracking-widest bg-transparent focus:outline-none"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="Highest">Highest</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="space-y-8">
          {filteredTickets.length > 0 ? (
            filteredTickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <Search size={48} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-400 font-medium">No projects match your current filters.</p>
              <button 
                onClick={() => { setSearchQuery(''); setPriorityFilter('All'); }}
                className="mt-4 text-executive-gold font-bold text-xs uppercase tracking-widest hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        <section className="mt-32 p-10 md:p-20 bg-executive-navy rounded-[3rem] text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-executive-gold rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]" />
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-executive-gold mx-auto mb-8 backdrop-blur-sm">
              <Zap size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready for the Next Enterprise Challenge?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Our methodology ensures document integrity, professional alignment, and executive-grade deliverables across all digital assets.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-10 py-4 bg-executive-gold text-white font-display font-bold rounded-2xl hover:bg-white hover:text-executive-navy transition-all duration-500 shadow-2xl shadow-black/20">
                Initiate New Project
              </button>
              <button className="px-10 py-4 bg-white/5 text-white border border-white/10 font-display font-bold rounded-2xl hover:bg-white/10 transition-all duration-500">
                View Methodology
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-20 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-executive-navy rounded-lg flex items-center justify-center text-white">
              <Award size={18} />
            </div>
            <span className="font-display font-bold text-executive-navy tracking-tight">EliteTask Portfolio</span>
          </div>
          
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">
            &copy; 2026 EliteTask Systems &bull; Confidential Enterprise Record &bull; All Rights Reserved
          </p>
          
          <div className="flex gap-6">
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-executive-navy hover:bg-slate-100 transition-all cursor-pointer">
              <ShieldCheck size={18} />
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-executive-navy hover:bg-slate-100 transition-all cursor-pointer">
              <Clock size={18} />
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-executive-navy hover:bg-slate-100 transition-all cursor-pointer">
              <User size={18} />
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-executive-navy text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-black transition-all z-50"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
